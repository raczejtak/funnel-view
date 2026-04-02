#!/usr/bin/env python3
"""Automated GPT 5.4 critique loop for funnel-view dashboard."""
import asyncio, base64, os, json, time, sys, re

# Load env
env_content = open(os.path.expanduser("~/.claude/.env")).read()
for line in env_content.split("\n"):
    if "=" in line and not line.startswith("#"):
        key, val = line.split("=", 1)
        os.environ[key.strip()] = val.strip().strip('"')

from openai import OpenAI
client = OpenAI(api_key=os.environ["OPENAI_KEY"])

SYSTEM = """You review dark analytics dashboards. Rate (Stripe=7, Linear=8, Apple=9+). Give score and 3 CSS-only fixes. Be specific with values. No new features."""

PORT = 4200  # funnel-view dev server

async def screenshot(iteration):
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(headless=True)
        pg = await b.new_page(viewport={"width": 1440, "height": 960})
        try:
            await pg.goto(f"http://localhost:{PORT}/funnel-view/", timeout=8000)
        except:
            pass
        await pg.wait_for_timeout(2500)
        path = f"/tmp/funnel-loop-{iteration}.png"
        await pg.screenshot(path=path, full_page=True)
        await b.close()
        return path

def critique(img_path, iteration, prev_score="2.0"):
    with open(img_path, "rb") as f:
        img_b64 = base64.b64encode(f.read()).decode()

    resp = client.responses.create(
        model="gpt-5.4",
        input=[
            {"role": "system", "content": SYSTEM},
            {"role": "user", "content": [
                {"type": "input_text", "text": f"Iteration {iteration}. Previous score: {prev_score}/10. Rate this dashboard from scratch. You MUST output SCORE and 3 FIX lines. Be BRUTAL."},
                {"type": "input_image", "image_url": f"data:image/png;base64,{img_b64}"}
            ]}
        ],
        reasoning={"effort": "medium"},
        store=True,
        service_tier="flex",
        max_output_tokens=2000
    )

    text = ""
    for block in resp.output:
        if block.type == "message" and hasattr(block, 'content') and block.content:
            for c in block.content:
                t = getattr(c, 'text', None)
                if t:
                    text += t

    if not text:
        for block in resp.output:
            if block.type == "reasoning":
                s = getattr(block, 'summary', None)
                if s:
                    for item in s:
                        t = item if isinstance(item, str) else (item.get('text', '') if isinstance(item, dict) else str(item))
                        if t:
                            text += t + "\n"

    if not text:
        text = f"[Empty - blocks: {[b.type for b in resp.output]}]"
    return text

def extract_score(text):
    m = re.search(r'SCORE:\s*(\d+\.?\d*)', text)
    if m:
        return m.group(1)
    m = re.search(r'(\d+\.?\d*)\s*/\s*10', text)
    if m:
        return m.group(1)
    return None

async def run_batch(start_iter, count, prev_score="2.0"):
    results = []
    score = prev_score
    for i in range(count):
        iteration = start_iter + i
        print(f"\n{'='*50}")
        print(f"ITERATION {iteration} (prev: {score})")
        print('='*50)

        img_path = await screenshot(iteration)
        result = critique(img_path, iteration, score)
        print(result)

        new_score = extract_score(result)
        if new_score:
            score = new_score

        results.append({"iteration": iteration, "score": score, "feedback": result})

        with open("/tmp/funnel-critique-log.jsonl", "a") as f:
            f.write(json.dumps({"iter": iteration, "score": score, "time": time.strftime("%H:%M:%S"), "feedback": result}) + "\n")

        print(f"\n>>> Score: {score}/10")

    return results, score

if __name__ == "__main__":
    start = int(sys.argv[1]) if len(sys.argv) > 1 else 1
    count = int(sys.argv[2]) if len(sys.argv) > 2 else 5
    prev = sys.argv[3] if len(sys.argv) > 3 else "2.0"
    results, final = asyncio.run(run_batch(start, count, prev))
    print(f"\n{'='*50}")
    print(f"BATCH COMPLETE: iter {start}-{start+count-1}")
    print(f"Final score: {final}/10")
    print('='*50)

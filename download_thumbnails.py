import argparse
import json
import os
import urllib.parse
import urllib.request

videos = [
    {
        "id": "edit-thumb-1.jpg",
        "url": "https://www.tiktok.com/@amdi_design/video/7647218554764397845",
        "title": "Fashion Brand Showcase",
    },
    {
        "id": "edit-thumb-2.jpg",
        "url": "https://www.tiktok.com/@amdi_design/video/7647964379580812564",
        "title": "Brand Highlight Reel",
    },
]

headers = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    )
}


def main():
    parser = argparse.ArgumentParser(description="Download TikTok video cover thumbnails via oEmbed.")
    parser.add_argument("--force", action="store_true", help="Overwrite existing thumbnail files.")
    args = parser.parse_args()

    for v in videos:
        if os.path.exists(v["id"]) and not args.force:
            print(f"Skipping {v['title']} ({v['id']} already exists; pass --force to overwrite).")
            continue

        print(f"Fetching oEmbed for {v['title']} ({v['url']})...")
        oembed_endpoint = f"https://www.tiktok.com/oembed?url={urllib.parse.quote(v['url'], safe='')}"
        try:
            req = urllib.request.Request(oembed_endpoint, headers=headers)
            with urllib.request.urlopen(req, timeout=10) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                thumb_url = data.get("thumbnail_url")
                if not thumb_url:
                    print(f"No thumbnail_url returned for {v['title']}.")
                    continue
                print(f"Found thumbnail URL: {thumb_url}")
                img_req = urllib.request.Request(thumb_url, headers=headers)
                with urllib.request.urlopen(img_req, timeout=15) as img_resp:
                    content = img_resp.read()
                with open(v["id"], "wb") as f:
                    f.write(content)
                print(f"Saved {v['id']} successfully!")
        except Exception as e:
            print(f"Error fetching {v['title']}: {e}")


if __name__ == "__main__":
    main()

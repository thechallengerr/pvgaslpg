import requests
from bs4 import BeautifulSoup
import json
import urllib3

urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

url = "https://pvgaslpg.com.vn"
headers = {"User-Agent": "Mozilla/5.0"}

response = requests.get(url, headers=headers, verify=False)
response.encoding = "utf-8"
soup = BeautifulSoup(response.text, "html.parser")

data = []

rows = soup.find_all("div", class_="ro")
for row in rows:
    divs = row.find_all("div", recursive=False)
    if len(divs) >= 3:
        area = divs[0].get_text(strip=True)
        price12 = divs[1].get_text(strip=True)
        price45 = divs[2].get_text(strip=True)

        if not price12.endswith("đ"):
            price12 += "đ"
        if not price45.endswith("đ"):
            price45 += "đ"

        data.append({
            "area": area,
            "price12": price12,
            "price45": price45
        })

with open("assets/data/gasprice.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print("✅ Đã lưu dữ liệu vào assets/data/gasprice.json")

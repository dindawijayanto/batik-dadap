<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:8b5e3c,50:c2a27c,100:e8d8c3&height=150&section=header&text=Batik%20Try-On%20%C2%B7%20Prototype&fontSize=38&fontColor=ffffff&animation=fadeIn&fontAlignY=40&desc=Where%20Dadap%20Batik%20started%20%F0%9F%8C%B1&descAlignY=62&descSize=15" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-early%20prototype-c2a27c?style=for-the-badge" />
  <img src="https://img.shields.io/badge/TypeScript-React-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/tRPC-Hono-2596BE?style=for-the-badge" />
</p>

## 🌱 What is this?

The **first prototype** (April 2026) of the batik virtual try-on that later became [**Dadap Batik**](https://github.com/dindawijayanto/dadap-batik). It was used to test the idea and the rules before building the real product.

> 👉 Looking for the live version? See [dadap-batik](https://github.com/dindawijayanto/dadap-batik) and [dadapbatik.com](https://dadapbatik.com).

## 🧪 What it tried out

- 📏 **Body type from height and weight:** BMI → slim / medium / large → size S / M / L
- 🧵 **Fabric estimate:** how many meters of fabric a shirt, dress, or blouse needs for each size
- 💰 **Price estimate:** fabric price × meters + tailoring cost
- 🖼️ **Canvas try-on preview:** pick a fabric from the catalog and preview it on a model

The size idea carried over into the final product, where the BMI-based size now picks the base model for the Gemini-powered try-on.

## 🛠️ Tech stack

React + TypeScript + Vite · Tailwind CSS + shadcn/ui · tRPC on Hono · Drizzle ORM + MySQL · Zod

## 🚀 Run it

```bash
cd app
npm install
cp .env.example .env
npm run dev
```

<p align="center">Made with 🤎 by <a href="https://github.com/dindawijayanto">Dinda</a></p>

# Supabase + Jsspreadsheet Demo
這是一個使用 React 框架、jspreadsheet-ce 和 Supabase 建立的示範專案。它旨在展示如何將即時、互動的電子表格（由 jspreadsheet 提供）與後端資料庫（由 Supabase 提供）整合，實現即時的資料讀取、寫入和更新。

## 技術棧
- 前端框架: React
- 表格元件: jspreadsheet-ce
- 後端服務: Supabase

## 專案設定與執行
### 先決條件
- Node.js (建議 v18 或更高版本)
- pnpm

### 步驟

#### 安裝依賴套件
在專案根目錄中執行以下指令來安裝所有必要的依賴套件：
```bash
pnpm install
```

#### 設定 Supabase
複製 `.env.template` 建立一個 `.env`檔案，並完成環境變數

#### 執行專案
在本地開發環境中執行專案：
```bash
pnpm dev
```
這將啟動一個本地開發伺服器。在瀏覽器中開啟 http://localhost:5173 即可看到應用程式。

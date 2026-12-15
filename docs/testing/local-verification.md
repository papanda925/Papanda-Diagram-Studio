# ローカル検証手順

Node.js 22 を推奨。追加の npm パッケージは不要。

```sh
git clone https://github.com/papanda925/Papanda-Diagram-Studio.git
cd Papanda-Diagram-Studio
git rev-parse HEAD
node --test tests/prototype.test.cjs
```

ブラウザでは apps/web/prototype/index.html を開き、図形追加、接続、ドラッグ、形状変更、Undo/Redo、JSON保存と復元を確認する。

2026-12-15 検証環境確認: Node.js v22.16.0、Chromium 実行ファイルあり。git clone は Could not resolve host: github.com で失敗。テスト未実行。合格判定なし。次は GitHub連携から取得した正確なファイルを実行環境へ移す方法を検討する。

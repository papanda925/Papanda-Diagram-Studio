# 公式Mermaidプレビューの導入

リポジトリのルートで Node.js と npm が利用できることを確認します。

```sh
npm install --no-save --package-lock=false mermaid@11.12.0
python3 -m http.server 8000 --bind 127.0.0.1
```

ブラウザで http://127.0.0.1:8000/apps/web/prototype/ を開き、公式エンジンで描画を押します。CDNや有料APIは不要です。初回のnpm取得にはネット接続が必要です。

## 確認用コード

- フローチャート: `flowchart TD\n A --> B`
- シーケンス図: `sequenceDiagram\n Alice->>Bob: Hello`
- 状態遷移図: `stateDiagram-v2\n [*] --> Ready`

上記の `\n` は実際の改行に置き換えます。公式プレビューは編集用モデルを変更しません。独自編集は対応済みフローチャート構文に限られます。

## 検証状況

11.12.0 は導入候補として固定したバージョンです。実際のnpm取得、依存関係監査、ブラウザ描画は未検証です。公開配布前にライセンスと脆弱性を確認してください。

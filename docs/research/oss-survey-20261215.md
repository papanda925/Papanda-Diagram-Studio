# OSS一次調査・採用候補
調査日: 2026-12-15

## 根拠
- https://github.com/archyne/archyne
- https://github.com/mermaid-js/mermaid
- https://github.com/mermaid-js/mermaid-live-editor
- https://github.com/mermaid-js/mermaid-live-editor/blob/develop/src/lib/util/mermaid.ts

## 暫定選定
公式Mermaidを描画・構文検証の基準とする。Archyneを双方向編集の最優先調査候補とする。Live Editorをプレビュー・拡張登録の参考とする。
Archyneはローカル動作、図形編集とコード同期、コメントによる座標保存、往復変換テストを公開資料で説明している。gantt、pie、mindmap等は視覚編集対象外。MITは本体に適用され、Azureアイコンには別条件があるため初期製品への同梱は見送る。
公式Live Editorは外部図種ZenUMLを登録する実装がある。外部描画サービスへのリンクは採用しない。
公式Mermaidのv13開発では構造変更があるため、安定版のタグと依存関係を固定するまで内部APIへの依存を避ける。

## 設計案
共通文書モデル、図種別パーサー・シリアライザー、視覚編集、公式描画アダプターを分離する。
未対応構文は破棄せずテキスト編集と描画に切り替える。解析失敗時は元コードと最後の正常な図を保持する。
外部有料API、GitHub Actionsは使用しない。

## 次の検証
1. 各候補のコミット固定、LICENSEと依存ライセンス確認。
2. Pele、MermaidStudioを追加調査。
3. 公式安定版の図種一覧と外部拡張を区別して台帳化。
4. 図種ごとに描画・解析・視覚編集・コード生成・往復保持を別々に試験。
5. フローチャートで最小試作。

## 未確認
公開README等に基づく一次調査であり、ソース全体の監査、ビルド、実機試験、全図種対応数の確定、最終ライセンス選定は未実施。
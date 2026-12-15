# OSS詳細調査 第2回

2026-12-15

## Archyne
出典: https://github.com/archyne/archyne/blob/main/README.md
公開READMEでは7系統の視覚編集、公式Mermaidパーサー利用、構造編集時のコード再生成、座標・経由点コメント、ELK自動配置、往復変換テストを説明。flowchart/state/ER/class/sequence/C4を確認。第7系統の詳細は要確認。gantt/pie/mindmap/timelineは描画・テキスト編集のみ。MIT本体と第三者素材を分離し、Azureアイコンは初期採用対象外。

## Pele
出典: https://pele.wiki/pages/faq.html
MIT、Node.js同期描画、画面幅対応。公式描画との完全互換や外部プラグイン対応は保証されない。主エンジンではなく比較候補。

## 設計決定案
公式Mermaidを基準とし、Archyneの再利用可能性を優先調査。元コードを正本とし、未対応構文を含む文書は破壊的な再生成を禁止する。位置情報はコメントまたは別ファイルに保持。図種別アダプターで編集UIを切り替える。

## 検証計画
無編集保存の完全一致、構造編集後の意味保持、未知構文の保持、構文エラー時の元文書保持、同一端点の複数辺、コメント・設定・日本語・入れ子の保持を試験する。

## 未完了
MermaidStudioの同名製品の特定、Archyneの実ソース監査、依存ライセンスの確認、コミット固定、ビルド、実機試験。今回の調査は公開READMEとFAQに基づく。コード流用は未実施。

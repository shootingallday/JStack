# Embeddings and vector search (pgvector 0.8.7, Voyage 4, OpenAI text-embedding-3, checked 2026-11-27)

- Compare a cached full-context prompt with retrieval on representative questions. For hybrid search, combine lexical and vector results with reciprocal rank fusion, then measure whether reranking improves recall.
- **Voyage 4 models share one vector space:** corpus with `voyage-4-large`, queries with `voyage-4-lite`, or open-weight `voyage-4-nano` locally; `voyage-code-4` for code; rerank with `rerank-3` or `rerank-3-lite`. Set `input_type` `"query"` or `"document"`.
- **Store the model id and dimension with every vector.** pgvector indexes `vector` up to 2,000 dimensions, `halfvec` to 4,000, `bit` to 64,000, so `text-embedding-3-large` (3072) needs `halfvec` or `dimensions`.
- **The query operator matches the index opclass,** or the planner scans everything: normalized vectors use `vector_ip_ops` with `<#>`, cosine uses `vector_cosine_ops` with `<=>`.
- **Filtered HNSW needs `SET LOCAL hnsw.iterative_scan = relaxed_order`** with a `hnsw.max_scan_tuples` cap; at the default `ef_search = 40`, a filter matching 10% of rows returns about 4.
- **A distance threshold goes outside a `MATERIALIZED` CTE** that orders and limits; other filters go inside.
- **At scale, index `binary_quantize(embedding)::bit(N)`** with `bit_hamming_ops` and rerank the top 20 to 100 on full vectors. Past Postgres, pgvectorscale's StreamingDiskANN; locally, `sqlite-vec` pinned to an exact version (pre-v1).
- **Embeddings cached on disk by content hash plus model;** the end-to-end check compares approximate results with exact search on a fixed query set, so lost recall fails.

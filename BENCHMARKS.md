# Benchmarks

clk: ~2.89 GHz
cpu: INTEL(R) XEON(R) PLATINUM 8573C
runtime: bun 1.5.0 (x64-linux)

| • constructors | avg              | min         | p75         | p99         | max         |
| -------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Ok(1)          | `  4.34 ns/iter` | `  3.08 ns` | `  3.79 ns` | ` 12.28 ns` | `115.78 ns` |
| Err(1)         | `  4.45 ns/iter` | `  3.04 ns` | `  4.31 ns` | ` 12.37 ns` | `111.75 ns` |
| Some(1)        | `  4.80 ns/iter` | `  3.39 ns` | `  4.60 ns` | ` 12.61 ns` | `120.61 ns` |
| None()         | `  4.78 ns/iter` | `  3.38 ns` | `  4.58 ns` | ` 11.67 ns` | `106.30 ns` |

| • Result - queries  | avg              | min         | p75         | p99         | max         |
| ------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Ok.isOk()           | `129.63 ps/iter` | ` 83.74 ps` | `101.81 ps` | `  1.79 ns` | ` 15.66 ns` |
| Err.isOk()          | `230.58 ps/iter` | `110.11 ps` | `178.47 ps` | `  1.79 ns` | ` 14.69 ns` |
| Ok.isErr()          | `281.55 ps/iter` | `120.12 ps` | `178.47 ps` | `  3.25 ns` | ` 18.13 ns` |
| Err.isErr()         | `315.23 ps/iter` | `148.68 ps` | `177.73 ps` | `  7.87 ns` | ` 17.23 ns` |
| Ok.isOkAnd (true)   | `  4.72 ns/iter` | `  3.88 ns` | `  4.61 ns` | `  7.32 ns` | ` 17.99 ns` |
| Err.isOkAnd         | `  3.62 ns/iter` | `  3.13 ns` | `  3.69 ns` | `  5.10 ns` | ` 11.53 ns` |
| Ok.isErrAnd         | `  5.68 ns/iter` | `  4.94 ns` | `  5.77 ns` | `  7.25 ns` | ` 16.32 ns` |
| Err.isErrAnd (true) | `  6.77 ns/iter` | `  5.64 ns` | `  6.78 ns` | ` 11.83 ns` | ` 19.09 ns` |

| • Result - conversions | avg              | min         | p75         | p99         | max         |
| ---------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Ok.ok()                | `  9.75 ns/iter` | `  7.68 ns` | `  9.32 ns` | ` 16.99 ns` | `112.45 ns` |
| Err.ok()               | ` 10.52 ns/iter` | `  8.59 ns` | ` 10.20 ns` | ` 17.08 ns` | `124.51 ns` |
| Ok.err()               | `  7.30 ns/iter` | `  5.79 ns` | `  6.90 ns` | ` 13.83 ns` | `112.39 ns` |
| Err.err()              | `  7.26 ns/iter` | `  5.76 ns` | `  6.86 ns` | ` 13.50 ns` | `111.06 ns` |

| • Result - map family | avg              | min         | p75         | p99         | max         |
| --------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Ok.map (alloc)        | `  7.68 ns/iter` | `  6.11 ns` | `  7.24 ns` | ` 14.28 ns` | `129.73 ns` |
| Err.map (reuse)       | `  4.95 ns/iter` | `  4.11 ns` | `  5.09 ns` | `  7.07 ns` | ` 14.65 ns` |
| Ok.mapOr              | `  5.40 ns/iter` | `  4.52 ns` | `  5.45 ns` | `  8.08 ns` | ` 15.92 ns` |
| Err.mapOr             | `  5.01 ns/iter` | `  4.13 ns` | `  5.11 ns` | `  6.64 ns` | ` 15.37 ns` |
| Ok.mapOrElse          | `  5.48 ns/iter` | `  4.73 ns` | `  5.54 ns` | `  7.77 ns` | ` 33.15 ns` |
| Err.mapOrElse         | `  7.48 ns/iter` | `  5.87 ns` | `  7.07 ns` | ` 14.62 ns` | `119.79 ns` |
| Ok.mapErr (reuse)     | `  5.17 ns/iter` | `  4.33 ns` | `  5.13 ns` | `  7.19 ns` | ` 16.42 ns` |
| Err.mapErr (alloc)    | `  7.16 ns/iter` | `  5.69 ns` | `  6.75 ns` | ` 13.60 ns` | `123.56 ns` |

| • Result - inspect family | avg              | min         | p75         | p99         | max         |
| ------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Ok.inspect                | `  7.08 ns/iter` | `  5.50 ns` | `  6.63 ns` | ` 14.06 ns` | `123.92 ns` |
| Err.inspect               | `  6.72 ns/iter` | `  5.26 ns` | `  6.29 ns` | ` 13.20 ns` | `111.24 ns` |
| Ok.inspectErr             | `  5.31 ns/iter` | `  4.54 ns` | `  5.44 ns` | `  6.99 ns` | ` 23.74 ns` |
| Err.inspectErr            | `  7.06 ns/iter` | `  5.53 ns` | `  6.65 ns` | ` 13.43 ns` | `120.60 ns` |

| • Result - unwrap family | avg              | min         | p75         | p99         | max         |
| ------------------------ | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Ok.unwrap                | `  4.99 ns/iter` | `  4.06 ns` | `  5.18 ns` | `  7.17 ns` | ` 17.98 ns` |
| Err.unwrapErr            | `  4.71 ns/iter` | `  4.06 ns` | `  4.78 ns` | `  6.37 ns` | ` 15.07 ns` |
| Ok.expect                | `  5.06 ns/iter` | `  4.37 ns` | `  5.11 ns` | `  6.68 ns` | ` 22.11 ns` |
| Err.expectErr            | `  4.70 ns/iter` | `  4.01 ns` | `  4.78 ns` | `  6.26 ns` | ` 17.71 ns` |
| Ok.unwrapOr              | `  4.73 ns/iter` | `  4.09 ns` | `  4.78 ns` | `  6.28 ns` | ` 14.70 ns` |
| Err.unwrapOr             | `  4.79 ns/iter` | `  4.08 ns` | `  4.86 ns` | `  6.39 ns` | ` 15.02 ns` |
| Ok.unwrapOrElse          | `  5.02 ns/iter` | `  4.33 ns` | `  5.11 ns` | `  6.68 ns` | ` 28.09 ns` |
| Err.unwrapOrElse         | `  7.21 ns/iter` | `  5.54 ns` | `  6.82 ns` | ` 13.58 ns` | `121.73 ns` |

| • Result - combinators | avg              | min         | p75         | p99         | max         |
| ---------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Ok.and (reuse)         | `  5.74 ns/iter` | `  4.95 ns` | `  5.78 ns` | `  7.82 ns` | ` 22.28 ns` |
| Err.and (reuse)        | `  5.17 ns/iter` | `  4.44 ns` | `  5.21 ns` | `  8.57 ns` | ` 15.72 ns` |
| Ok.andThen (alloc)     | ` 14.13 ns/iter` | ` 10.98 ns` | ` 13.48 ns` | ` 30.72 ns` | `139.99 ns` |
| Err.andThen (alloc)    | `  4.92 ns/iter` | `  4.04 ns` | `  5.11 ns` | `  6.90 ns` | ` 18.32 ns` |
| Ok.or (reuse)          | `  5.49 ns/iter` | `  4.61 ns` | `  5.55 ns` | `  7.53 ns` | ` 17.77 ns` |
| Err.or (reuse)         | `  5.32 ns/iter` | `  4.41 ns` | `  5.44 ns` | `  6.97 ns` | ` 16.76 ns` |
| Ok.orElse (alloc)      | `  5.32 ns/iter` | `  4.61 ns` | `  5.44 ns` | `  6.94 ns` | ` 23.05 ns` |
| Err.orElse (alloc)     | `  6.98 ns/iter` | `  5.34 ns` | `  6.60 ns` | ` 13.94 ns` | `122.78 ns` |

| • Result - flatten / transpose / match | avg              | min         | p75         | p99         | max         |
| -------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Result.flatten                         | `  5.74 ns/iter` | `  4.77 ns` | `  5.79 ns` | `  7.78 ns` | ` 24.96 ns` |
| Ok(Some).transpose                     | ` 20.79 ns/iter` | ` 16.10 ns` | ` 19.82 ns` | ` 98.18 ns` | `150.06 ns` |
| Ok(None).transpose                     | `  7.36 ns/iter` | `  5.77 ns` | `  6.98 ns` | ` 15.67 ns` | `119.14 ns` |
| Err.transpose                          | ` 10.99 ns/iter` | `  8.59 ns` | ` 10.37 ns` | ` 27.41 ns` | `114.63 ns` |
| Ok.match                               | ` 10.86 ns/iter` | `  8.55 ns` | ` 10.55 ns` | ` 20.12 ns` | `118.91 ns` |
| Err.match                              | `  5.57 ns/iter` | `  4.67 ns` | `  5.70 ns` | `  7.17 ns` | ` 37.44 ns` |

| • Result - iter | avg              | min         | p75         | p99         | max         |
| --------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Ok.iter         | ` 11.21 ns/iter` | `  8.58 ns` | ` 10.57 ns` | ` 20.11 ns` | `136.16 ns` |
| Err.iter        | `  4.44 ns/iter` | `  3.75 ns` | `  4.44 ns` | `  7.77 ns` | ` 23.26 ns` |

| • Result - catchUnwind         | avg              | min         | p75         | p99         | max         |
| ------------------------------ | ---------------- | ----------- | ----------- | ----------- | ----------- |
| catchUnwind (wrap + call, Ok)  | ` 18.60 ns/iter` | ` 14.58 ns` | ` 17.82 ns` | ` 95.52 ns` | `126.60 ns` |
| catchUnwind (call only, Ok)    | ` 10.52 ns/iter` | `  8.40 ns` | ` 10.27 ns` | ` 19.09 ns` | `126.18 ns` |
| catchUnwind (wrap + call, Err) | `675.41 ns/iter` | `580.51 ns` | `690.58 ns` | `847.61 ns` | `  1.02 µs` |
| catchUnwind (call only, catch) | `649.03 ns/iter` | `593.50 ns` | `661.01 ns` | `785.89 ns` | `824.56 ns` |

| • Option - queries    | avg              | min         | p75         | p99         | max         |
| --------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Some.isSome()         | `  4.73 ns/iter` | `  4.05 ns` | `  4.78 ns` | `  7.44 ns` | ` 18.65 ns` |
| None.isSome()         | `  4.73 ns/iter` | `  4.07 ns` | `  4.78 ns` | `  7.10 ns` | ` 14.72 ns` |
| Some.isNone()         | `  4.37 ns/iter` | `  3.76 ns` | `  4.44 ns` | `  6.03 ns` | ` 16.24 ns` |
| None.isNone()         | `  4.66 ns/iter` | `  4.05 ns` | `  4.77 ns` | `  6.21 ns` | ` 14.04 ns` |
| Some.isSomeAnd (true) | `  5.22 ns/iter` | `  4.12 ns` | `  5.36 ns` | `  7.10 ns` | ` 16.04 ns` |
| None.isSomeAnd        | `  5.03 ns/iter` | `  4.25 ns` | `  5.11 ns` | `  7.15 ns` | ` 17.78 ns` |
| Some.isNoneOr (true)  | `  5.02 ns/iter` | `  4.38 ns` | `  5.11 ns` | `  6.64 ns` | ` 15.50 ns` |
| None.isNoneOr         | `  5.05 ns/iter` | `  4.12 ns` | `  5.11 ns` | `  6.71 ns` | ` 17.45 ns` |

| • Option - unwrap family | avg              | min         | p75         | p99         | max         |
| ------------------------ | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Some.unwrap              | `  4.41 ns/iter` | `  3.76 ns` | `  4.44 ns` | `  6.61 ns` | ` 14.14 ns` |
| Some.expect              | `  4.77 ns/iter` | `  4.09 ns` | `  4.78 ns` | `  7.75 ns` | ` 24.71 ns` |
| Some.unwrapOr            | `  4.74 ns/iter` | `  4.09 ns` | `  4.78 ns` | `  6.46 ns` | ` 17.63 ns` |
| None.unwrapOr            | `  5.42 ns/iter` | `  4.37 ns` | `  5.64 ns` | `  7.08 ns` | ` 15.54 ns` |
| Some.unwrapOrElse        | `  7.34 ns/iter` | `  5.76 ns` | `  7.02 ns` | ` 12.98 ns` | `118.86 ns` |
| None.unwrapOrElse        | `  6.87 ns/iter` | `  5.44 ns` | `  6.51 ns` | ` 12.00 ns` | `109.34 ns` |

| • Option - map family | avg              | min         | p75         | p99         | max         |
| --------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Some.map (alloc)      | `  7.38 ns/iter` | `  5.83 ns` | `  7.04 ns` | ` 13.50 ns` | `131.93 ns` |
| None.map (alloc)      | `  9.11 ns/iter` | `  7.11 ns` | `  8.79 ns` | ` 17.95 ns` | `133.58 ns` |
| Some.mapOr            | `  5.27 ns/iter` | `  4.53 ns` | `  5.44 ns` | `  7.34 ns` | ` 14.72 ns` |
| None.mapOr            | `  5.26 ns/iter` | `  4.53 ns` | `  5.38 ns` | `  6.92 ns` | ` 14.39 ns` |
| Some.mapOrElse        | `  7.27 ns/iter` | `  5.81 ns` | `  7.01 ns` | ` 13.97 ns` | `115.50 ns` |
| None.mapOrElse        | `  9.22 ns/iter` | `  7.38 ns` | `  8.96 ns` | ` 17.55 ns` | `127.76 ns` |
| Some.inspect          | `  6.72 ns/iter` | `  5.34 ns` | `  6.47 ns` | ` 13.16 ns` | `115.41 ns` |
| None.inspect          | `  6.50 ns/iter` | `  5.11 ns` | `  6.21 ns` | ` 13.33 ns` | `115.42 ns` |

| • Option - okOr family | avg              | min         | p75         | p99         | max         |
| ---------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Some.okOr              | `  7.00 ns/iter` | `  5.69 ns` | `  6.76 ns` | ` 12.75 ns` | `112.31 ns` |
| None.okOr              | `  7.31 ns/iter` | `  5.91 ns` | `  7.04 ns` | ` 13.05 ns` | `126.18 ns` |
| Some.okOrElse          | `  7.42 ns/iter` | `  5.64 ns` | `  7.22 ns` | ` 14.87 ns` | `125.55 ns` |
| None.okOrElse          | ` 10.78 ns/iter` | `  8.22 ns` | ` 10.31 ns` | ` 25.68 ns` | `119.80 ns` |

| • Option - combinators     | avg              | min         | p75         | p99         | max         |
| -------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Some.and (reuse/optb)      | `  4.73 ns/iter` | `  3.94 ns` | `  4.78 ns` | `  6.39 ns` | ` 18.96 ns` |
| None.and (alloc)           | `  7.25 ns/iter` | `  5.79 ns` | `  7.04 ns` | ` 13.20 ns` | `123.92 ns` |
| Some.andThen (alloc)       | ` 13.44 ns/iter` | ` 10.85 ns` | ` 13.00 ns` | ` 24.28 ns` | `124.49 ns` |
| None.andThen (alloc)       | `  7.37 ns/iter` | `  5.81 ns` | `  7.08 ns` | ` 13.35 ns` | `123.03 ns` |
| Some.filter (true, reuse)  | ` 10.97 ns/iter` | `  8.58 ns` | ` 10.45 ns` | ` 20.70 ns` | `125.56 ns` |
| Some.filter (false, alloc) | ` 10.88 ns/iter` | `  8.59 ns` | ` 10.37 ns` | ` 22.99 ns` | `120.01 ns` |
| None.filter (alloc)        | `  7.76 ns/iter` | `  6.01 ns` | `  7.64 ns` | ` 15.01 ns` | `130.60 ns` |
| Some.or (reuse)            | `  5.45 ns/iter` | `  4.66 ns` | `  5.45 ns` | `  7.41 ns` | ` 15.69 ns` |
| None.or (reuse/optb)       | `  5.09 ns/iter` | `  4.45 ns` | `  5.21 ns` | `  6.62 ns` | ` 14.40 ns` |
| Some.orElse (reuse)        | `  7.19 ns/iter` | `  5.71 ns` | `  6.93 ns` | ` 12.68 ns` | `118.90 ns` |
| None.orElse (alloc)        | `  7.12 ns/iter` | `  5.49 ns` | `  6.85 ns` | ` 13.20 ns` | `116.99 ns` |
| Some xor None (reuse)      | `  6.82 ns/iter` | `  5.54 ns` | `  6.98 ns` | `  8.65 ns` | ` 19.36 ns` |
| None xor Some (reuse/optb) | `  5.38 ns/iter` | `  4.66 ns` | `  5.45 ns` | `  7.03 ns` | ` 15.02 ns` |
| Some xor Some (alloc)      | `  8.32 ns/iter` | `  6.56 ns` | `  8.10 ns` | ` 16.06 ns` | `116.77 ns` |

| • Option - mutation             | avg              | min         | p75         | p99         | max         |
| ------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Some.insert                     | `  4.37 ns/iter` | `  3.75 ns` | `  4.45 ns` | `  6.03 ns` | ` 18.88 ns` |
| None.insert                     | `  4.55 ns/iter` | `  3.80 ns` | `  4.64 ns` | `  6.23 ns` | ` 22.06 ns` |
| Some.getOrInsert (existing)     | `  4.70 ns/iter` | `  4.06 ns` | `  4.78 ns` | `  6.32 ns` | ` 26.15 ns` |
| None.getOrInsert (insert)       | `  4.80 ns/iter` | `  4.15 ns` | `  4.88 ns` | `  6.38 ns` | ` 24.64 ns` |
| Some.getOrInsertWith (existing) | `  4.72 ns/iter` | `  4.05 ns` | `  4.78 ns` | `  6.25 ns` | ` 41.15 ns` |
| None.getOrInsertWith (insert)   | `  7.00 ns/iter` | `  5.48 ns` | `  6.73 ns` | ` 13.33 ns` | `119.33 ns` |
| Some.take                       | `  7.27 ns/iter` | `  5.78 ns` | `  6.97 ns` | ` 13.87 ns` | `122.92 ns` |
| None.take                       | ` 11.58 ns/iter` | `  9.20 ns` | ` 11.04 ns` | ` 21.10 ns` | `120.28 ns` |
| Some.takeIf (true)              | ` 21.22 ns/iter` | ` 16.75 ns` | ` 20.51 ns` | ` 95.65 ns` | `134.47 ns` |
| Some.takeIf (false)             | ` 15.88 ns/iter` | ` 12.33 ns` | ` 15.25 ns` | ` 46.19 ns` | `126.93 ns` |
| Some.replace                    | ` 11.83 ns/iter` | `  9.35 ns` | ` 11.36 ns` | ` 22.42 ns` | `137.21 ns` |
| None.replace                    | ` 11.69 ns/iter` | `  9.25 ns` | ` 11.26 ns` | ` 20.64 ns` | `120.46 ns` |

| • Option - flatten / transpose / unzip / match | avg              | min         | p75         | p99         | max         |
| ---------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Option.flatten                                 | `  7.06 ns/iter` | `  5.96 ns` | `  7.13 ns` | `  9.12 ns` | ` 34.05 ns` |
| Some(Ok).transpose                             | ` 21.34 ns/iter` | ` 17.07 ns` | ` 20.43 ns` | ` 93.52 ns` | `148.29 ns` |
| Some(Err).transpose                            | ` 16.23 ns/iter` | ` 13.58 ns` | ` 15.58 ns` | ` 47.14 ns` | `138.18 ns` |
| None.transpose                                 | ` 14.29 ns/iter` | ` 11.12 ns` | ` 13.68 ns` | ` 40.42 ns` | `129.03 ns` |
| Some.unzip                                     | ` 27.36 ns/iter` | ` 23.39 ns` | ` 26.34 ns` | `116.04 ns` | `151.67 ns` |
| None.unzip                                     | ` 23.37 ns/iter` | ` 17.92 ns` | ` 22.35 ns` | `109.49 ns` | `140.39 ns` |
| Some.match                                     | ` 14.96 ns/iter` | ` 11.60 ns` | ` 14.55 ns` | ` 27.04 ns` | `133.71 ns` |
| None.match                                     | ` 10.39 ns/iter` | `  7.69 ns` | ` 10.21 ns` | ` 20.26 ns` | `129.51 ns` |

| • Option - iter | avg              | min         | p75         | p99         | max         |
| --------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Some.iter       | ` 12.96 ns/iter` | ` 10.08 ns` | ` 12.36 ns` | ` 30.20 ns` | `139.49 ns` |
| None.iter       | `  5.03 ns/iter` | `  4.26 ns` | `  5.11 ns` | `  6.61 ns` | ` 27.79 ns` |

| • Async Result - terminal unwrap       | avg              | min         | p75         | p99         | max         |
| -------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| AsyncResult.unwrap (Ok path)           | `103.17 ns/iter` | ` 85.64 ns` | `103.22 ns` | `188.26 ns` | `258.66 ns` |
| AsyncResult.unwrapErr (Err path)       | `104.43 ns/iter` | ` 91.64 ns` | `103.88 ns` | `212.03 ns` | `235.37 ns` |
| AsyncResult.unwrap (Err path -> panic) | `981.60 ns/iter` | `910.65 ns` | `987.67 ns` | `  1.13 µs` | `  1.15 µs` |

| • Async Result - sync-typed methods | avg              | min         | p75         | p99         | max         |
| ----------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Result.mapOrElseAsync (Ok path)     | `140.44 ns/iter` | `111.48 ns` | `143.61 ns` | `260.33 ns` | `365.21 ns` |
| Result.mapOrElseAsync (Err path)    | `134.82 ns/iter` | `113.12 ns` | `135.16 ns` | `242.00 ns` | `274.08 ns` |
| Result.unwrapOrElseAsync (Ok path)  | ` 76.34 ns/iter` | ` 63.03 ns` | ` 77.09 ns` | `164.55 ns` | `193.56 ns` |
| Result.unwrapOrElseAsync (Err path) | `123.88 ns/iter` | `103.94 ns` | `124.53 ns` | `222.03 ns` | `269.48 ns` |

| • Async Result - transform methods      | avg              | min         | p75         | p99         | max         |
| --------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Ok.mapAsync (alloc AsyncResult)         | `332.90 ns/iter` | `289.77 ns` | `331.52 ns` | `472.55 ns` | `587.39 ns` |
| Err.mapAsync (alloc AsyncResult)        | `190.36 ns/iter` | `161.51 ns` | `190.19 ns` | `320.26 ns` | `411.98 ns` |
| Ok.mapErrAsync (alloc AsyncResult)      | `191.15 ns/iter` | `160.59 ns` | `192.68 ns` | `313.78 ns` | `410.73 ns` |
| Err.mapErrAsync (alloc AsyncResult)     | `332.75 ns/iter` | `282.48 ns` | `336.02 ns` | `460.18 ns` | `594.87 ns` |
| Ok.inspectAsync (alloc AsyncResult)     | `353.41 ns/iter` | `303.11 ns` | `355.00 ns` | `492.02 ns` | `640.85 ns` |
| Err.inspectAsync (alloc AsyncResult)    | `183.71 ns/iter` | `155.08 ns` | `183.51 ns` | `312.35 ns` | `403.40 ns` |
| Ok.inspectErrAsync (alloc AsyncResult)  | `188.61 ns/iter` | `160.20 ns` | `188.41 ns` | `292.47 ns` | `344.48 ns` |
| Err.inspectErrAsync (alloc AsyncResult) | `354.03 ns/iter` | `305.04 ns` | `354.54 ns` | `492.26 ns` | `518.17 ns` |
| Ok.andThenAsync (alloc AsyncResult)     | `310.30 ns/iter` | `268.35 ns` | `311.31 ns` | `432.08 ns` | `506.69 ns` |
| Err.andThenAsync (alloc AsyncResult)    | `194.73 ns/iter` | `168.35 ns` | `192.18 ns` | `310.13 ns` | `344.29 ns` |
| Ok.orElseAsync (alloc AsyncResult)      | `212.84 ns/iter` | `169.85 ns` | `201.37 ns` | `377.49 ns` | `483.74 ns` |
| Err.orElseAsync (alloc AsyncResult)     | `305.91 ns/iter` | `273.79 ns` | `305.88 ns` | `434.62 ns` | `578.53 ns` |

| • Async Result - then() wrapping | avg              | min         | p75         | p99         | max         |
| -------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| AsyncResult.then (await)         | `180.04 ns/iter` | `155.79 ns` | `179.85 ns` | `289.16 ns` | `317.15 ns` |

| • Async Result - catchUnwindAsync      | avg              | min         | p75         | p99         | max         |
| -------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| catchUnwindAsync (wrap + call, Ok)     | `395.94 ns/iter` | `358.29 ns` | `395.39 ns` | `514.49 ns` | `698.49 ns` |
| catchUnwindAsync (call only, Ok)       | `379.12 ns/iter` | `338.98 ns` | `379.51 ns` | `518.47 ns` | `555.98 ns` |
| catchUnwindAsync (wrap + call, reject) | `  1.01 µs/iter` | `924.99 ns` | `999.94 ns` | `  1.19 µs` | `  1.43 µs` |
| catchUnwindAsync (call only, reject)   | `986.13 ns/iter` | `915.40 ns` | `988.73 ns` | `  1.14 µs` | `  1.15 µs` |

| • Async Option - terminal unwrap      | avg              | min         | p75         | p99         | max         |
| ------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| AsyncOption.unwrap (Some path)        | `108.46 ns/iter` | ` 88.07 ns` | `109.48 ns` | `202.87 ns` | `257.66 ns` |
| AsyncOption.unwrap (None path -> Err) | `793.96 ns/iter` | `706.80 ns` | `784.49 ns` | `  1.01 µs` | `  1.16 µs` |

| • Async Option - sync-typed methods  | avg              | min         | p75         | p99         | max         |
| ------------------------------------ | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Option.mapOrElseAsync (Some path)    | `148.75 ns/iter` | `121.94 ns` | `148.04 ns` | `256.35 ns` | `352.92 ns` |
| Option.mapOrElseAsync (None path)    | `147.14 ns/iter` | `125.69 ns` | `146.83 ns` | `255.44 ns` | `276.50 ns` |
| Option.unwrapOrElseAsync (Some path) | ` 86.86 ns/iter` | ` 70.90 ns` | ` 86.92 ns` | `190.34 ns` | `226.10 ns` |
| Option.unwrapOrElseAsync (None path) | `134.94 ns/iter` | `111.35 ns` | `135.27 ns` | `242.02 ns` | `320.96 ns` |

| • Async Option - transform methods        | avg              | min         | p75         | p99         | max         |
| ----------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Some.mapAsync (alloc AsyncOption)         | `348.10 ns/iter` | `296.61 ns` | `348.39 ns` | `491.78 ns` | `604.21 ns` |
| None.mapAsync (alloc AsyncOption)         | `223.27 ns/iter` | `191.47 ns` | `223.20 ns` | `331.26 ns` | `359.17 ns` |
| Some.inspectAsync (alloc AsyncOption)     | `360.63 ns/iter` | `314.25 ns` | `359.82 ns` | `504.22 ns` | `524.00 ns` |
| None.inspectAsync (alloc AsyncOption)     | `191.39 ns/iter` | `162.18 ns` | `190.77 ns` | `315.29 ns` | `340.13 ns` |
| Some.andThenAsync (alloc AsyncOption)     | `335.71 ns/iter` | `301.75 ns` | `334.14 ns` | `455.86 ns` | `489.46 ns` |
| None.andThenAsync (alloc AsyncOption)     | `216.65 ns/iter` | `185.38 ns` | `214.03 ns` | `359.03 ns` | `494.21 ns` |
| Some.filterAsync true (alloc AsyncOption) | `354.13 ns/iter` | `306.95 ns` | `356.17 ns` | `518.24 ns` | `580.64 ns` |
| None.filterAsync (alloc AsyncOption)      | `210.11 ns/iter` | `179.25 ns` | `211.79 ns` | `328.44 ns` | `349.78 ns` |
| Some.orElseAsync (alloc AsyncOption)      | `184.99 ns/iter` | `155.66 ns` | `184.63 ns` | `300.72 ns` | `353.36 ns` |
| None.orElseAsync (alloc AsyncOption)      | `307.08 ns/iter` | `261.54 ns` | `308.72 ns` | `445.86 ns` | `648.06 ns` |
| Some.okOrElseAsync (alloc AsyncResult)    | `196.40 ns/iter` | `162.71 ns` | `193.94 ns` | `333.99 ns` | `424.10 ns` |
| None.okOrElseAsync (alloc AsyncResult)    | `334.62 ns/iter` | `288.57 ns` | `339.42 ns` | `451.17 ns` | `488.38 ns` |
| Some.getOrInsertWithAsync (existing)      | ` 88.22 ns/iter` | ` 71.59 ns` | ` 88.59 ns` | `184.51 ns` | `232.88 ns` |
| None.getOrInsertWithAsync (insert)        | `280.19 ns/iter` | `238.66 ns` | `280.54 ns` | `405.77 ns` | `610.94 ns` |

| • Async Option - then() wrapping | avg              | min         | p75         | p99         | max         |
| -------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| AsyncOption.then (await)         | `169.47 ns/iter` | `144.79 ns` | `171.98 ns` | `278.78 ns` | `312.37 ns` |

| • Option - combinator operand matrix | avg              | min         | p75         | p99         | max         |
| ------------------------------------ | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Option.and some sync + sync          | `  3.93 ns/iter` | `  3.16 ns` | `  3.96 ns` | `  7.96 ns` | ` 15.23 ns` |
| Option.and some sync + async         | `305.78 ns/iter` | `263.66 ns` | `306.22 ns` | `450.99 ns` | `752.82 ns` |
| Option.and some async + sync         | `298.85 ns/iter` | `259.41 ns` | `295.96 ns` | `562.24 ns` | `655.16 ns` |
| Option.and some async + async        | `443.94 ns/iter` | `390.24 ns` | `438.34 ns` | `887.66 ns` | `  1.03 µs` |
| Option.or some sync + sync           | `  6.22 ns/iter` | `  4.25 ns` | `  6.37 ns` | `  8.82 ns` | ` 28.97 ns` |
| Option.or some sync + async          | `315.55 ns/iter` | `280.94 ns` | `310.86 ns` | `615.24 ns` | `680.81 ns` |
| Option.or some async + sync          | `299.01 ns/iter` | `270.36 ns` | `297.68 ns` | `424.49 ns` | `659.68 ns` |
| Option.or some async + async         | `445.34 ns/iter` | `393.80 ns` | `441.80 ns` | `647.38 ns` | `845.17 ns` |
| Option.xor some sync + sync          | ` 12.07 ns/iter` | `  7.80 ns` | ` 11.81 ns` | ` 20.04 ns` | `138.55 ns` |
| Option.xor some sync + async         | `323.39 ns/iter` | `293.07 ns` | `324.26 ns` | `475.82 ns` | `601.77 ns` |
| Option.xor some async + sync         | `302.27 ns/iter` | `255.83 ns` | `302.26 ns` | `445.67 ns` | `678.33 ns` |
| Option.xor some async + async        | `467.24 ns/iter` | `408.82 ns` | `462.74 ns` | `771.66 ns` | `902.13 ns` |
| Option.zip some sync + sync          | ` 18.55 ns/iter` | ` 14.62 ns` | ` 17.89 ns` | ` 43.53 ns` | `160.87 ns` |
| Option.zip some sync + async         | `341.65 ns/iter` | `295.51 ns` | `339.62 ns` | `496.18 ns` | `645.03 ns` |
| Option.zip some async + sync         | `340.67 ns/iter` | `282.91 ns` | `335.46 ns` | `622.71 ns` | `713.41 ns` |
| Option.zip some async + async        | `472.64 ns/iter` | `421.45 ns` | `471.94 ns` | `734.05 ns` | `943.92 ns` |
| Option.and none sync + sync          | ` 13.25 ns/iter` | ` 10.10 ns` | ` 12.86 ns` | ` 27.33 ns` | `133.82 ns` |
| Option.and none sync + async         | `318.31 ns/iter` | `273.55 ns` | `316.70 ns` | `462.51 ns` | `597.24 ns` |
| Option.and none async + sync         | `314.93 ns/iter` | `264.23 ns` | `312.98 ns` | `559.71 ns` | `672.24 ns` |
| Option.and none async + async        | `468.86 ns/iter` | `392.18 ns` | `467.77 ns` | `862.33 ns` | `896.08 ns` |
| Option.or none sync + sync           | `  7.95 ns/iter` | `  6.40 ns` | `  7.95 ns` | ` 16.49 ns` | ` 28.29 ns` |
| Option.or none sync + async          | `324.08 ns/iter` | `288.04 ns` | `318.71 ns` | `624.97 ns` | `661.45 ns` |
| Option.or none async + sync          | `298.15 ns/iter` | `269.80 ns` | `299.12 ns` | `424.73 ns` | `438.38 ns` |
| Option.or none async + async         | `456.67 ns/iter` | `389.59 ns` | `458.08 ns` | `674.42 ns` | `888.74 ns` |
| Option.xor none sync + sync          | `  8.58 ns/iter` | `  7.12 ns` | `  8.64 ns` | ` 15.12 ns` | ` 25.77 ns` |
| Option.xor none sync + async         | `316.22 ns/iter` | `273.14 ns` | `314.01 ns` | `596.03 ns` | `643.75 ns` |
| Option.xor none async + sync         | `296.76 ns/iter` | `252.42 ns` | `298.04 ns` | `423.25 ns` | `461.22 ns` |
| Option.xor none async + async        | `445.00 ns/iter` | `378.62 ns` | `449.65 ns` | `616.19 ns` | `623.62 ns` |
| Option.zip none sync + sync          | ` 10.77 ns/iter` | `  8.56 ns` | ` 10.61 ns` | ` 19.27 ns` | `127.68 ns` |
| Option.zip none sync + async         | `314.59 ns/iter` | `266.44 ns` | `314.77 ns` | `444.45 ns` | `625.78 ns` |
| Option.zip none async + sync         | `306.13 ns/iter` | `262.72 ns` | `306.77 ns` | `460.17 ns` | `657.15 ns` |
| Option.zip none async + async        | `457.65 ns/iter` | `404.15 ns` | `457.66 ns` | `665.59 ns` | `888.91 ns` |

| • Result - combinator operand matrix | avg              | min         | p75         | p99         | max         |
| ------------------------------------ | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Result.and ok sync + sync            | `278.99 ps/iter` | `193.60 ps` | `263.92 ps` | `421.14 ps` | ` 15.31 ns` |
| Result.and ok sync + async           | `294.97 ns/iter` | `251.73 ns` | `293.84 ns` | `440.05 ns` | `775.47 ns` |
| Result.and ok async + sync           | `294.47 ns/iter` | `263.27 ns` | `291.69 ns` | `542.33 ns` | `625.60 ns` |
| Result.and ok async + async          | `459.34 ns/iter` | `416.25 ns` | `456.56 ns` | `785.74 ns` | `  1.06 µs` |
| Result.or ok sync + sync             | `  6.23 ns/iter` | `  4.29 ns` | `  6.36 ns` | `  8.75 ns` | ` 20.20 ns` |
| Result.or ok sync + async            | `297.01 ns/iter` | `267.87 ns` | `297.41 ns` | `428.85 ns` | `629.57 ns` |
| Result.or ok async + sync            | `299.13 ns/iter` | `258.97 ns` | `295.16 ns` | `587.99 ns` | `657.65 ns` |
| Result.or ok async + async           | `455.88 ns/iter` | `415.47 ns` | `452.42 ns` | `606.33 ns` | `626.54 ns` |
| Result.and err sync + sync           | `  6.77 ns/iter` | `  5.51 ns` | `  6.86 ns` | ` 14.47 ns` | ` 23.97 ns` |
| Result.and err sync + async          | `299.18 ns/iter` | `256.11 ns` | `297.49 ns` | `437.27 ns` | `542.90 ns` |
| Result.and err async + sync          | `291.53 ns/iter` | `266.34 ns` | `291.90 ns` | `425.95 ns` | `529.92 ns` |
| Result.and err async + async         | `463.19 ns/iter` | `415.62 ns` | `462.55 ns` | `673.28 ns` | `801.29 ns` |
| Result.or err sync + sync            | `  6.48 ns/iter` | `  5.48 ns` | `  6.45 ns` | `  9.05 ns` | ` 18.47 ns` |
| Result.or err sync + async           | `303.99 ns/iter` | `274.12 ns` | `306.05 ns` | `443.32 ns` | `550.58 ns` |
| Result.or err async + sync           | `296.05 ns/iter` | `266.09 ns` | `297.06 ns` | `436.50 ns` | `455.91 ns` |
| Result.or err async + async          | `458.81 ns/iter` | `397.88 ns` | `461.19 ns` | `605.95 ns` | `627.46 ns` |

| • AsyncOption - Some wrapper methods     | avg              | min         | p75         | p99         | max         |
| ---------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| AsyncOption.toString (Some)              | `183.85 ns/iter` | `159.56 ns` | `185.01 ns` | `302.79 ns` | `402.09 ns` |
| AsyncOption.iter (Some)                  | `306.85 ns/iter` | `273.74 ns` | `305.29 ns` | `435.20 ns` | `479.20 ns` |
| AsyncOption.then (Some)                  | `130.11 ns/iter` | `109.12 ns` | `131.17 ns` | `237.89 ns` | `261.28 ns` |
| AsyncOption.isSome (Some)                | `114.13 ns/iter` | ` 97.78 ns` | `115.36 ns` | `212.78 ns` | `238.34 ns` |
| AsyncOption.isSomeAnd (Some)             | `122.43 ns/iter` | `101.64 ns` | `122.53 ns` | `207.56 ns` | `283.70 ns` |
| AsyncOption.isNone (Some)                | `117.53 ns/iter` | ` 96.17 ns` | `116.23 ns` | `217.94 ns` | `261.92 ns` |
| AsyncOption.isNoneOr (Some)              | `119.64 ns/iter` | ` 99.07 ns` | `119.58 ns` | `241.00 ns` | `281.40 ns` |
| AsyncOption.expect (Some)                | `124.27 ns/iter` | `103.91 ns` | `123.56 ns` | `232.07 ns` | `273.17 ns` |
| AsyncOption.unwrap (Some)                | `116.11 ns/iter` | ` 96.69 ns` | `115.72 ns` | `222.97 ns` | `248.15 ns` |
| AsyncOption.unwrapOr (Some)              | `124.30 ns/iter` | `101.37 ns` | `123.95 ns` | `237.73 ns` | `278.19 ns` |
| AsyncOption.unwrapOrElse (Some)          | `125.63 ns/iter` | `105.91 ns` | `126.11 ns` | `232.66 ns` | `282.95 ns` |
| AsyncOption.unwrapOrElseAsync (Some)     | `155.44 ns/iter` | `130.07 ns` | `155.89 ns` | `267.55 ns` | `365.37 ns` |
| AsyncOption.map (Some)                   | `285.78 ns/iter` | `247.36 ns` | `287.42 ns` | `421.59 ns` | `512.59 ns` |
| AsyncOption.mapAsync (Some)              | `452.93 ns/iter` | `402.41 ns` | `457.00 ns` | `611.41 ns` | `659.01 ns` |
| AsyncOption.inspect (Some)               | `277.98 ns/iter` | `252.02 ns` | `279.26 ns` | `409.44 ns` | `473.88 ns` |
| AsyncOption.inspectAsync (Some)          | `454.64 ns/iter` | `412.57 ns` | `458.36 ns` | `606.78 ns` | `642.38 ns` |
| AsyncOption.mapOr (Some)                 | `126.13 ns/iter` | `104.74 ns` | `125.27 ns` | `239.67 ns` | `258.49 ns` |
| AsyncOption.mapOrElse (Some)             | `125.08 ns/iter` | `105.94 ns` | `124.72 ns` | `226.83 ns` | `256.29 ns` |
| AsyncOption.mapOrElseAsync (Some)        | `212.87 ns/iter` | `184.76 ns` | `213.43 ns` | `328.69 ns` | `404.73 ns` |
| AsyncOption.okOr (Some)                  | `279.23 ns/iter` | `246.02 ns` | `280.11 ns` | `412.02 ns` | `505.94 ns` |
| AsyncOption.okOrElse (Some)              | `289.74 ns/iter` | `249.86 ns` | `291.87 ns` | `415.42 ns` | `532.24 ns` |
| AsyncOption.okOrElseAsync (Some)         | `341.20 ns/iter` | `298.64 ns` | `341.53 ns` | `511.96 ns` | `662.03 ns` |
| AsyncOption.and (Some)                   | `299.61 ns/iter` | `274.44 ns` | `301.77 ns` | `431.78 ns` | `451.31 ns` |
| AsyncOption.andThen (Some)               | `297.02 ns/iter` | `270.67 ns` | `297.25 ns` | `430.93 ns` | `593.13 ns` |
| AsyncOption.andThenAsync (Some)          | `429.90 ns/iter` | `391.33 ns` | `428.26 ns` | `593.30 ns` | `697.68 ns` |
| AsyncOption.filter (Some)                | `292.92 ns/iter` | `266.76 ns` | `292.63 ns` | `427.22 ns` | `459.69 ns` |
| AsyncOption.filterAsync (Some)           | `472.67 ns/iter` | `428.96 ns` | `469.22 ns` | `638.11 ns` | `710.27 ns` |
| AsyncOption.or (Some)                    | `292.96 ns/iter` | `261.75 ns` | `294.87 ns` | `431.73 ns` | `478.46 ns` |
| AsyncOption.orElse (Some)                | `284.73 ns/iter` | `244.38 ns` | `285.57 ns` | `415.66 ns` | `437.44 ns` |
| AsyncOption.orElseAsync (Some)           | `332.40 ns/iter` | `293.29 ns` | `333.50 ns` | `473.92 ns` | `493.59 ns` |
| AsyncOption.xor (Some)                   | `310.38 ns/iter` | `268.99 ns` | `310.55 ns` | `465.17 ns` | `527.69 ns` |
| AsyncOption.flatten (Some)               | `281.02 ns/iter` | `247.40 ns` | `283.71 ns` | `394.27 ns` | `442.77 ns` |
| AsyncOption.transpose (Some)             | `284.71 ns/iter` | `258.53 ns` | `285.89 ns` | `431.77 ns` | `462.82 ns` |
| AsyncOption.zip (Some)                   | `322.22 ns/iter` | `277.59 ns` | `323.88 ns` | `461.95 ns` | `516.05 ns` |
| AsyncOption.unzip (Some)                 | `792.89 ns/iter` | `710.59 ns` | `804.46 ns` | `967.54 ns` | `  1.04 µs` |
| AsyncOption.match (Some)                 | `132.80 ns/iter` | `107.97 ns` | `132.37 ns` | `245.19 ns` | `279.58 ns` |
| AsyncOption.eq (Some)                    | `355.99 ns/iter` | `301.56 ns` | `357.67 ns` | `489.29 ns` | `602.54 ns` |
| AsyncOption[Symbol.asyncIterator] (Some) | `334.67 ns/iter` | `288.86 ns` | `338.20 ns` | `444.63 ns` | `470.92 ns` |

| • AsyncOption - None wrapper methods     | avg              | min         | p75         | p99         | max         |
| ---------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| AsyncOption.toString (None)              | `175.57 ns/iter` | `158.27 ns` | `176.93 ns` | `294.34 ns` | `350.97 ns` |
| AsyncOption.iter (None)                  | `224.04 ns/iter` | `186.71 ns` | `223.74 ns` | `350.06 ns` | `376.39 ns` |
| AsyncOption.then (None)                  | `137.77 ns/iter` | `120.90 ns` | `138.02 ns` | `246.57 ns` | `276.80 ns` |
| AsyncOption.isSome (None)                | `122.38 ns/iter` | `107.06 ns` | `124.19 ns` | `220.59 ns` | `254.61 ns` |
| AsyncOption.isSomeAnd (None)             | `128.38 ns/iter` | `105.02 ns` | `129.26 ns` | `234.42 ns` | `273.99 ns` |
| AsyncOption.isNone (None)                | `124.21 ns/iter` | `100.99 ns` | `124.49 ns` | `230.22 ns` | `264.33 ns` |
| AsyncOption.isNoneOr (None)              | `125.60 ns/iter` | `105.83 ns` | `125.92 ns` | `232.51 ns` | `307.88 ns` |
| AsyncOption.expect (None)                | `838.24 ns/iter` | `764.63 ns` | `835.24 ns` | `  1.05 µs` | `  1.06 µs` |
| AsyncOption.unwrap (None)                | `817.38 ns/iter` | `739.93 ns` | `807.94 ns` | `  1.03 µs` | `  1.10 µs` |
| AsyncOption.unwrapOr (None)              | `128.68 ns/iter` | `111.59 ns` | `129.59 ns` | `242.13 ns` | `269.35 ns` |
| AsyncOption.unwrapOrElse (None)          | `131.45 ns/iter` | `114.09 ns` | `131.64 ns` | `243.67 ns` | `285.00 ns` |
| AsyncOption.unwrapOrElseAsync (None)     | `207.44 ns/iter` | `177.93 ns` | `207.78 ns` | `323.31 ns` | `378.36 ns` |
| AsyncOption.map (None)                   | `292.98 ns/iter` | `256.76 ns` | `295.24 ns` | `415.07 ns` | `430.44 ns` |
| AsyncOption.mapAsync (None)              | `360.54 ns/iter` | `316.44 ns` | `360.22 ns` | `513.91 ns` | `591.41 ns` |
| AsyncOption.inspect (None)               | `287.92 ns/iter` | `264.82 ns` | `288.88 ns` | `424.52 ns` | `446.63 ns` |
| AsyncOption.inspectAsync (None)          | `353.03 ns/iter` | `310.55 ns` | `352.51 ns` | `505.11 ns` | `523.74 ns` |
| AsyncOption.mapOr (None)                 | `128.09 ns/iter` | `104.99 ns` | `129.46 ns` | `236.56 ns` | `261.17 ns` |
| AsyncOption.mapOrElse (None)             | `137.63 ns/iter` | `113.79 ns` | `138.62 ns` | `253.41 ns` | `292.98 ns` |
| AsyncOption.mapOrElseAsync (None)        | `213.21 ns/iter` | `183.79 ns` | `214.11 ns` | `338.29 ns` | `428.70 ns` |
| AsyncOption.okOr (None)                  | `289.00 ns/iter` | `248.25 ns` | `290.14 ns` | `444.50 ns` | `536.19 ns` |
| AsyncOption.okOrElse (None)              | `294.00 ns/iter` | `249.14 ns` | `295.13 ns` | `431.66 ns` | `501.47 ns` |
| AsyncOption.okOrElseAsync (None)         | `475.21 ns/iter` | `421.79 ns` | `473.06 ns` | `642.25 ns` | `861.26 ns` |
| AsyncOption.and (None)                   | `309.57 ns/iter` | `280.85 ns` | `311.09 ns` | `445.62 ns` | `475.15 ns` |
| AsyncOption.andThen (None)               | `288.97 ns/iter` | `254.39 ns` | `290.66 ns` | `415.57 ns` | `458.13 ns` |
| AsyncOption.andThenAsync (None)          | `349.57 ns/iter` | `316.75 ns` | `350.86 ns` | `484.88 ns` | `499.07 ns` |
| AsyncOption.filter (None)                | `291.81 ns/iter` | `269.44 ns` | `293.11 ns` | `412.23 ns` | `430.41 ns` |
| AsyncOption.filterAsync (None)           | `355.56 ns/iter` | `319.59 ns` | `355.57 ns` | `493.05 ns` | `504.11 ns` |
| AsyncOption.or (None)                    | `302.86 ns/iter` | `273.44 ns` | `303.01 ns` | `436.36 ns` | `544.49 ns` |
| AsyncOption.orElse (None)                | `291.61 ns/iter` | `264.90 ns` | `291.95 ns` | `433.28 ns` | `472.77 ns` |
| AsyncOption.orElseAsync (None)           | `418.53 ns/iter` | `380.81 ns` | `420.19 ns` | `557.73 ns` | `593.14 ns` |
| AsyncOption.xor (None)                   | `303.72 ns/iter` | `268.38 ns` | `305.70 ns` | `446.12 ns` | `470.80 ns` |
| AsyncOption.flatten (None)               | `283.55 ns/iter` | `256.15 ns` | `284.65 ns` | `425.88 ns` | `524.78 ns` |
| AsyncOption.transpose (None)             | `293.23 ns/iter` | `270.18 ns` | `294.76 ns` | `422.27 ns` | `434.22 ns` |
| AsyncOption.zip (None)                   | `323.80 ns/iter` | `294.19 ns` | `324.09 ns` | `459.66 ns` | `471.26 ns` |
| AsyncOption.unzip (None)                 | `808.07 ns/iter` | `739.91 ns` | `809.20 ns` | `  1.07 µs` | `  1.11 µs` |
| AsyncOption.match (None)                 | `138.37 ns/iter` | `116.69 ns` | `138.97 ns` | `247.64 ns` | `265.29 ns` |
| AsyncOption.eq (None)                    | `254.60 ns/iter` | `229.80 ns` | `256.31 ns` | `368.13 ns` | `420.38 ns` |
| AsyncOption[Symbol.asyncIterator] (None) | `229.07 ns/iter` | `204.78 ns` | `229.13 ns` | `361.37 ns` | `410.33 ns` |

| • AsyncResult - Ok wrapper methods     | avg              | min         | p75         | p99         | max         |
| -------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| AsyncResult.toString (Ok)              | `175.50 ns/iter` | `158.09 ns` | `175.41 ns` | `293.70 ns` | `334.95 ns` |
| AsyncResult.iter (Ok)                  | `319.13 ns/iter` | `274.87 ns` | `318.88 ns` | `442.04 ns` | `457.11 ns` |
| AsyncResult.then (Ok)                  | `130.02 ns/iter` | `115.17 ns` | `130.76 ns` | `230.32 ns` | `267.65 ns` |
| AsyncResult.isOk (Ok)                  | `116.21 ns/iter` | `101.52 ns` | `116.41 ns` | `214.98 ns` | `261.22 ns` |
| AsyncResult.isOkAnd (Ok)               | `122.49 ns/iter` | `104.05 ns` | `122.82 ns` | `234.24 ns` | `308.28 ns` |
| AsyncResult.isErr (Ok)                 | `123.07 ns/iter` | `108.15 ns` | `124.45 ns` | `234.20 ns` | `256.82 ns` |
| AsyncResult.isErrAnd (Ok)              | `128.03 ns/iter` | `110.32 ns` | `129.05 ns` | `244.43 ns` | `280.56 ns` |
| AsyncResult.ok (Ok)                    | `282.35 ns/iter` | `258.23 ns` | `281.49 ns` | `424.72 ns` | `500.24 ns` |
| AsyncResult.err (Ok)                   | `279.76 ns/iter` | `242.04 ns` | `278.58 ns` | `413.53 ns` | `441.91 ns` |
| AsyncResult.map (Ok)                   | `301.36 ns/iter` | `274.58 ns` | `301.15 ns` | `447.86 ns` | `539.76 ns` |
| AsyncResult.mapAsync (Ok)              | `465.07 ns/iter` | `418.37 ns` | `464.64 ns` | `618.55 ns` | `815.91 ns` |
| AsyncResult.mapOr (Ok)                 | `122.08 ns/iter` | `101.23 ns` | `122.99 ns` | `214.43 ns` | `249.03 ns` |
| AsyncResult.mapOrElse (Ok)             | `126.32 ns/iter` | `102.96 ns` | `126.74 ns` | `234.26 ns` | `267.97 ns` |
| AsyncResult.mapOrElseAsync (Ok)        | `211.29 ns/iter` | `178.94 ns` | `211.46 ns` | `323.39 ns` | `351.52 ns` |
| AsyncResult.mapErr (Ok)                | `304.40 ns/iter` | `257.24 ns` | `287.72 ns` | `563.23 ns` | `605.61 ns` |
| AsyncResult.mapErrAsync (Ok)           | `357.55 ns/iter` | `314.86 ns` | `350.89 ns` | `698.74 ns` | `769.35 ns` |
| AsyncResult.inspect (Ok)               | `285.08 ns/iter` | `258.85 ns` | `284.37 ns` | `428.51 ns` | `483.11 ns` |
| AsyncResult.inspectAsync (Ok)          | `450.52 ns/iter` | `413.11 ns` | `449.60 ns` | `616.98 ns` | `896.78 ns` |
| AsyncResult.inspectErr (Ok)            | `280.73 ns/iter` | `248.75 ns` | `280.72 ns` | `405.48 ns` | `470.16 ns` |
| AsyncResult.inspectErrAsync (Ok)       | `327.37 ns/iter` | `284.69 ns` | `328.71 ns` | `445.72 ns` | `479.97 ns` |
| AsyncResult.expect (Ok)                | `123.76 ns/iter` | `104.39 ns` | `124.86 ns` | `230.49 ns` | `269.03 ns` |
| AsyncResult.unwrap (Ok)                | `118.38 ns/iter` | ` 98.66 ns` | `118.72 ns` | `223.48 ns` | `276.33 ns` |
| AsyncResult.expectErr (Ok)             | `970.41 ns/iter` | `883.73 ns` | `967.64 ns` | `  1.26 µs` | `  1.32 µs` |
| AsyncResult.unwrapErr (Ok)             | `960.95 ns/iter` | `839.72 ns` | `936.65 ns` | `  1.48 µs` | `  1.52 µs` |
| AsyncResult.and (Ok)                   | `296.86 ns/iter` | `248.16 ns` | `293.07 ns` | `523.21 ns` | `590.70 ns` |
| AsyncResult.andThen (Ok)               | `303.10 ns/iter` | `260.38 ns` | `297.38 ns` | `569.29 ns` | `596.87 ns` |
| AsyncResult.andThenAsync (Ok)          | `432.71 ns/iter` | `393.99 ns` | `431.24 ns` | `607.91 ns` | `721.57 ns` |
| AsyncResult.or (Ok)                    | `314.00 ns/iter` | `277.27 ns` | `310.06 ns` | `474.01 ns` | `603.96 ns` |
| AsyncResult.orElse (Ok)                | `287.75 ns/iter` | `256.98 ns` | `285.89 ns` | `452.43 ns` | `582.91 ns` |
| AsyncResult.orElseAsync (Ok)           | `350.02 ns/iter` | `317.09 ns` | `351.62 ns` | `483.13 ns` | `519.55 ns` |
| AsyncResult.unwrapOr (Ok)              | `131.74 ns/iter` | `111.36 ns` | `129.53 ns` | `255.03 ns` | `275.88 ns` |
| AsyncResult.unwrapOrElse (Ok)          | `132.59 ns/iter` | `112.40 ns` | `130.93 ns` | `263.65 ns` | `314.81 ns` |
| AsyncResult.unwrapOrElseAsync (Ok)     | `164.12 ns/iter` | `136.69 ns` | `160.94 ns` | `309.43 ns` | `353.27 ns` |
| AsyncResult.flatten (Ok)               | `300.05 ns/iter` | `252.66 ns` | `292.57 ns` | `532.56 ns` | `576.86 ns` |
| AsyncResult.transpose (Ok)             | `288.99 ns/iter` | `257.52 ns` | `291.42 ns` | `424.85 ns` | `481.11 ns` |
| AsyncResult.match (Ok)                 | `135.69 ns/iter` | `116.33 ns` | `133.70 ns` | `262.45 ns` | `284.04 ns` |
| AsyncResult.eq (Ok)                    | `351.14 ns/iter` | `316.82 ns` | `351.99 ns` | `568.50 ns` | `622.00 ns` |
| AsyncResult[Symbol.asyncIterator] (Ok) | `343.18 ns/iter` | `295.87 ns` | `342.44 ns` | `485.64 ns` | `647.46 ns` |

| • AsyncResult - Err wrapper methods     | avg              | min         | p75         | p99         | max         |
| --------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| AsyncResult.toString (Err)              | `185.35 ns/iter` | `159.41 ns` | `186.35 ns` | `292.23 ns` | `341.26 ns` |
| AsyncResult.iter (Err)                  | `225.95 ns/iter` | `195.40 ns` | `224.82 ns` | `337.55 ns` | `361.33 ns` |
| AsyncResult.then (Err)                  | `141.99 ns/iter` | `116.64 ns` | `141.79 ns` | `261.71 ns` | `292.31 ns` |
| AsyncResult.isOk (Err)                  | `123.81 ns/iter` | `103.99 ns` | `125.20 ns` | `233.70 ns` | `258.28 ns` |
| AsyncResult.isOkAnd (Err)               | `126.17 ns/iter` | `107.98 ns` | `127.14 ns` | `236.57 ns` | `308.76 ns` |
| AsyncResult.isErr (Err)                 | `122.35 ns/iter` | `107.31 ns` | `123.52 ns` | `227.62 ns` | `271.12 ns` |
| AsyncResult.isErrAnd (Err)              | `129.60 ns/iter` | `108.54 ns` | `130.65 ns` | `248.40 ns` | `273.35 ns` |
| AsyncResult.ok (Err)                    | `277.46 ns/iter` | `247.79 ns` | `278.02 ns` | `425.74 ns` | `515.89 ns` |
| AsyncResult.err (Err)                   | `279.85 ns/iter` | `241.12 ns` | `279.43 ns` | `409.15 ns` | `488.52 ns` |
| AsyncResult.map (Err)                   | `290.98 ns/iter` | `259.52 ns` | `288.77 ns` | `425.01 ns` | `491.93 ns` |
| AsyncResult.mapAsync (Err)              | `335.64 ns/iter` | `299.55 ns` | `336.96 ns` | `480.83 ns` | `740.57 ns` |
| AsyncResult.mapOr (Err)                 | `126.86 ns/iter` | `111.50 ns` | `127.27 ns` | `230.08 ns` | `256.55 ns` |
| AsyncResult.mapOrElse (Err)             | `129.74 ns/iter` | `108.27 ns` | `130.06 ns` | `224.85 ns` | `257.66 ns` |
| AsyncResult.mapOrElseAsync (Err)        | `214.33 ns/iter` | `191.19 ns` | `212.07 ns` | `337.86 ns` | `466.41 ns` |
| AsyncResult.mapErr (Err)                | `292.72 ns/iter` | `265.60 ns` | `293.09 ns` | `440.90 ns` | `453.40 ns` |
| AsyncResult.mapErrAsync (Err)           | `463.17 ns/iter` | `416.51 ns` | `460.99 ns` | `621.29 ns` | `644.31 ns` |
| AsyncResult.inspect (Err)               | `290.47 ns/iter` | `261.35 ns` | `289.12 ns` | `431.01 ns` | `500.36 ns` |
| AsyncResult.inspectAsync (Err)          | `349.81 ns/iter` | `314.74 ns` | `347.37 ns` | `491.32 ns` | `624.75 ns` |
| AsyncResult.inspectErr (Err)            | `288.55 ns/iter` | `262.57 ns` | `288.13 ns` | `431.95 ns` | `472.59 ns` |
| AsyncResult.inspectErrAsync (Err)       | `457.99 ns/iter` | `414.88 ns` | `458.71 ns` | `606.63 ns` | `784.30 ns` |
| AsyncResult.expect (Err)                | `958.57 ns/iter` | `853.86 ns` | `949.85 ns` | `  1.26 µs` | `  1.27 µs` |
| AsyncResult.unwrap (Err)                | `953.30 ns/iter` | `867.14 ns` | `946.34 ns` | `  1.20 µs` | `  1.27 µs` |
| AsyncResult.expectErr (Err)             | `128.51 ns/iter` | `110.66 ns` | `128.50 ns` | `230.31 ns` | `261.84 ns` |
| AsyncResult.unwrapErr (Err)             | `127.26 ns/iter` | `109.74 ns` | `127.78 ns` | `242.71 ns` | `268.90 ns` |
| AsyncResult.and (Err)                   | `297.33 ns/iter` | `261.20 ns` | `298.65 ns` | `431.91 ns` | `459.28 ns` |
| AsyncResult.andThen (Err)               | `284.01 ns/iter` | `259.25 ns` | `285.78 ns` | `420.26 ns` | `430.39 ns` |
| AsyncResult.andThenAsync (Err)          | `349.74 ns/iter` | `314.84 ns` | `348.72 ns` | `489.15 ns` | `491.81 ns` |
| AsyncResult.or (Err)                    | `304.28 ns/iter` | `274.56 ns` | `304.32 ns` | `440.28 ns` | `456.61 ns` |
| AsyncResult.orElse (Err)                | `294.02 ns/iter` | `259.54 ns` | `292.29 ns` | `429.80 ns` | `478.34 ns` |
| AsyncResult.orElseAsync (Err)           | `439.33 ns/iter` | `397.31 ns` | `436.18 ns` | `601.91 ns` | `636.85 ns` |
| AsyncResult.unwrapOr (Err)              | `130.48 ns/iter` | `111.85 ns` | `129.52 ns` | `246.59 ns` | `271.96 ns` |
| AsyncResult.unwrapOrElse (Err)          | `134.04 ns/iter` | `114.97 ns` | `133.54 ns` | `247.82 ns` | `276.44 ns` |
| AsyncResult.unwrapOrElseAsync (Err)     | `212.44 ns/iter` | `190.46 ns` | `211.53 ns` | `342.67 ns` | `410.12 ns` |
| AsyncResult.flatten (Err)               | `278.76 ns/iter` | `253.75 ns` | `276.61 ns` | `426.64 ns` | `483.81 ns` |
| AsyncResult.transpose (Err)             | `288.18 ns/iter` | `263.94 ns` | `289.43 ns` | `417.58 ns` | `462.73 ns` |
| AsyncResult.match (Err)                 | `131.38 ns/iter` | `113.45 ns` | `132.07 ns` | `227.79 ns` | `259.36 ns` |
| AsyncResult.eq (Err)                    | `266.94 ns/iter` | `241.68 ns` | `266.52 ns` | `388.97 ns` | `403.48 ns` |
| AsyncResult[Symbol.asyncIterator] (Err) | `246.96 ns/iter` | `218.10 ns` | `245.54 ns` | `366.08 ns` | `385.72 ns` |

| • Public async iteration - Some, resolved wrapper | avg              | min         | p75         | p99         | max         |
| ------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| public iter original (Some, resolved wrapper)     | `447.48 ns/iter` | `409.94 ns` | `445.95 ns` | `591.21 ns` | `602.76 ns` |
| public iter production (Some, resolved wrapper)   | `234.64 ns/iter` | `209.56 ns` | `232.60 ns` | `358.67 ns` | `377.43 ns` |

| • Public async iteration - Some, fresh wrapper | avg              | min         | p75         | p99         | max         |
| ---------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| public iter original (Some, fresh wrapper)     | `620.77 ns/iter` | `576.79 ns` | `613.80 ns` | `830.89 ns` | `883.42 ns` |
| public iter production (Some, fresh wrapper)   | `412.95 ns/iter` | `377.91 ns` | `413.58 ns` | `538.47 ns` | `556.01 ns` |

| • Async iteration comparison - Some, resolved promise | avg              | min         | p75         | p99         | max         |
| ----------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| iter original (Some, resolved promise)                | `308.86 ns/iter` | `282.03 ns` | `307.57 ns` | `453.47 ns` | `530.67 ns` |
| iter implicitAwait (Some, resolved promise)           | `259.52 ns/iter` | `232.35 ns` | `256.49 ns` | `381.51 ns` | `404.97 ns` |
| iter delegate (Some, resolved promise)                | `566.67 ns/iter` | `524.28 ns` | `562.36 ns` | `709.45 ns` | `721.86 ns` |
| iter direct (Some, resolved promise)                  | `247.61 ns/iter` | `222.66 ns` | `245.15 ns` | `364.84 ns` | `395.83 ns` |
| iter thenIterator (Some, resolved promise)            | `521.64 ns/iter` | `475.42 ns` | `520.73 ns` | `648.07 ns` | `711.39 ns` |
| iter fastThenIterator (Some, resolved promise)        | `440.75 ns/iter` | `401.54 ns` | `437.60 ns` | `617.25 ns` | `636.68 ns` |
| iter singleReadThenIterator (Some, resolved promise)  | `313.80 ns/iter` | `280.82 ns` | `311.66 ns` | `443.46 ns` | `514.11 ns` |

| • Async iteration comparison - Some, resolved wrapper | avg              | min         | p75         | p99         | max         |
| ----------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| iter original (Some, resolved wrapper)                | `462.49 ns/iter` | `416.11 ns` | `461.69 ns` | `614.59 ns` | `670.46 ns` |
| iter implicitAwait (Some, resolved wrapper)           | `438.14 ns/iter` | `398.74 ns` | `436.12 ns` | `590.61 ns` | `621.50 ns` |
| iter delegate (Some, resolved wrapper)                | `734.17 ns/iter` | `677.22 ns` | `733.05 ns` | `901.69 ns` | `910.23 ns` |
| iter direct (Some, resolved wrapper)                  | `415.86 ns/iter` | `383.67 ns` | `416.68 ns` | `557.50 ns` | `569.59 ns` |
| iter thenIterator (Some, resolved wrapper)            | `735.05 ns/iter` | `669.40 ns` | `729.17 ns` | `  1.01 µs` | `  1.06 µs` |
| iter fastThenIterator (Some, resolved wrapper)        | `634.94 ns/iter` | `579.22 ns` | `631.70 ns` | `863.82 ns` | `907.39 ns` |
| iter singleReadThenIterator (Some, resolved wrapper)  | `487.28 ns/iter` | `426.91 ns` | `482.92 ns` | `810.94 ns` | `834.53 ns` |

| • Async iteration comparison - Some, fresh wrapper | avg              | min         | p75         | p99         | max         |
| -------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| iter original (Some, fresh wrapper)                | `660.36 ns/iter` | `602.70 ns` | `651.18 ns` | `938.73 ns` | `  1.00 µs` |
| iter implicitAwait (Some, fresh wrapper)           | `636.02 ns/iter` | `582.79 ns` | `632.12 ns` | `791.95 ns` | `875.76 ns` |
| iter delegate (Some, fresh wrapper)                | `960.31 ns/iter` | `906.52 ns` | `965.61 ns` | `  1.12 µs` | `  1.12 µs` |
| iter direct (Some, fresh wrapper)                  | `607.42 ns/iter` | `561.03 ns` | `610.48 ns` | `755.22 ns` | `764.10 ns` |
| iter thenIterator (Some, fresh wrapper)            | `  1.06 µs/iter` | `989.07 ns` | `  1.06 µs` | `  1.21 µs` | `  1.22 µs` |
| iter fastThenIterator (Some, fresh wrapper)        | `  1.00 µs/iter` | `936.27 ns` | `  1.02 µs` | `  1.28 µs` | `  1.39 µs` |
| iter singleReadThenIterator (Some, fresh wrapper)  | `682.37 ns/iter` | `620.79 ns` | `676.92 ns` | `898.17 ns` | `922.89 ns` |

| • Public async iteration - None, resolved wrapper | avg              | min         | p75         | p99         | max         |
| ------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| public iter original (None, resolved wrapper)     | `323.26 ns/iter` | `294.15 ns` | `321.94 ns` | `453.05 ns` | `471.86 ns` |
| public iter production (None, resolved wrapper)   | `170.05 ns/iter` | `146.66 ns` | `168.14 ns` | `291.32 ns` | `322.66 ns` |

| • Public async iteration - None, fresh wrapper | avg              | min         | p75         | p99         | max         |
| ---------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| public iter original (None, fresh wrapper)     | `334.66 ns/iter` | `305.86 ns` | `333.59 ns` | `466.58 ns` | `482.37 ns` |
| public iter production (None, fresh wrapper)   | `173.98 ns/iter` | `153.05 ns` | `172.27 ns` | `293.43 ns` | `320.52 ns` |

| • Async iteration comparison - None, resolved promise | avg              | min         | p75         | p99         | max         |
| ----------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| iter original (None, resolved promise)                | `189.25 ns/iter` | `161.33 ns` | `187.40 ns` | `321.12 ns` | `342.18 ns` |
| iter implicitAwait (None, resolved promise)           | `189.70 ns/iter` | `168.83 ns` | `187.81 ns` | `326.50 ns` | `345.98 ns` |
| iter delegate (None, resolved promise)                | `426.52 ns/iter` | `376.55 ns` | `419.74 ns` | `597.64 ns` | `648.32 ns` |
| iter direct (None, resolved promise)                  | `178.25 ns/iter` | `159.92 ns` | `177.70 ns` | `299.24 ns` | `312.61 ns` |
| iter thenIterator (None, resolved promise)            | `325.59 ns/iter` | `296.15 ns` | `325.97 ns` | `462.61 ns` | `476.24 ns` |
| iter fastThenIterator (None, resolved promise)        | `236.57 ns/iter` | `212.64 ns` | `234.15 ns` | `366.42 ns` | `379.00 ns` |
| iter singleReadThenIterator (None, resolved promise)  | `166.52 ns/iter` | `148.23 ns` | `165.44 ns` | `288.52 ns` | `315.61 ns` |

| • Async iteration comparison - None, resolved wrapper | avg              | min         | p75         | p99         | max         |
| ----------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| iter original (None, resolved wrapper)                | `353.17 ns/iter` | `321.12 ns` | `351.46 ns` | `498.93 ns` | `536.07 ns` |
| iter implicitAwait (None, resolved wrapper)           | `355.08 ns/iter` | `321.56 ns` | `354.25 ns` | `496.46 ns` | `507.28 ns` |
| iter delegate (None, resolved wrapper)                | `572.77 ns/iter` | `525.06 ns` | `570.94 ns` | `733.22 ns` | `744.99 ns` |
| iter direct (None, resolved wrapper)                  | `341.88 ns/iter` | `312.74 ns` | `340.38 ns` | `489.79 ns` | `547.25 ns` |
| iter thenIterator (None, resolved wrapper)            | `463.98 ns/iter` | `423.44 ns` | `461.41 ns` | `607.93 ns` | `616.08 ns` |
| iter fastThenIterator (None, resolved wrapper)        | `384.94 ns/iter` | `352.30 ns` | `387.39 ns` | `526.35 ns` | `539.50 ns` |
| iter singleReadThenIterator (None, resolved wrapper)  | `311.08 ns/iter` | `283.91 ns` | `310.88 ns` | `451.71 ns` | `464.88 ns` |

| • Async iteration comparison - None, fresh wrapper | avg              | min         | p75         | p99         | max         |
| -------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| iter original (None, fresh wrapper)                | `347.79 ns/iter` | `314.71 ns` | `345.04 ns` | `491.89 ns` | `541.23 ns` |
| iter implicitAwait (None, fresh wrapper)           | `357.01 ns/iter` | `322.32 ns` | `354.37 ns` | `498.84 ns` | `521.20 ns` |
| iter delegate (None, fresh wrapper)                | `559.23 ns/iter` | `518.42 ns` | `562.09 ns` | `700.43 ns` | `710.64 ns` |
| iter direct (None, fresh wrapper)                  | `348.92 ns/iter` | `317.50 ns` | `348.96 ns` | `489.71 ns` | `502.13 ns` |
| iter thenIterator (None, fresh wrapper)            | `468.80 ns/iter` | `427.37 ns` | `465.93 ns` | `626.91 ns` | `652.36 ns` |
| iter fastThenIterator (None, fresh wrapper)        | `397.54 ns/iter` | `360.62 ns` | `394.72 ns` | `546.14 ns` | `577.73 ns` |
| iter singleReadThenIterator (None, fresh wrapper)  | `306.39 ns/iter` | `280.63 ns` | `305.68 ns` | `439.22 ns` | `456.81 ns` |

| • Public async iteration - Ok, resolved wrapper | avg              | min         | p75         | p99         | max         |
| ----------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| public iter original (Ok, resolved wrapper)     | `456.53 ns/iter` | `418.25 ns` | `456.18 ns` | `590.62 ns` | `599.77 ns` |
| public iter production (Ok, resolved wrapper)   | `227.05 ns/iter` | `203.52 ns` | `225.62 ns` | `354.32 ns` | `509.64 ns` |

| • Public async iteration - Ok, fresh wrapper | avg              | min         | p75         | p99         | max         |
| -------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| public iter original (Ok, fresh wrapper)     | `636.50 ns/iter` | `578.32 ns` | `633.87 ns` | `878.12 ns` | `928.18 ns` |
| public iter production (Ok, fresh wrapper)   | `398.79 ns/iter` | `365.10 ns` | `400.77 ns` | `521.72 ns` | `540.04 ns` |

| • Async iteration comparison - Ok, resolved promise | avg              | min         | p75         | p99         | max         |
| --------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| iter original (Ok, resolved promise)                | `333.13 ns/iter` | `302.94 ns` | `333.11 ns` | `465.71 ns` | `493.22 ns` |
| iter implicitAwait (Ok, resolved promise)           | `299.26 ns/iter` | `269.26 ns` | `297.54 ns` | `441.14 ns` | `578.99 ns` |
| iter delegate (Ok, resolved promise)                | `578.40 ns/iter` | `527.59 ns` | `577.10 ns` | `735.12 ns` | `749.86 ns` |
| iter direct (Ok, resolved promise)                  | `249.50 ns/iter` | `223.90 ns` | `249.02 ns` | `369.56 ns` | `397.29 ns` |
| iter thenIterator (Ok, resolved promise)            | `555.42 ns/iter` | `504.41 ns` | `553.44 ns` | `709.74 ns` | `830.35 ns` |
| iter fastThenIterator (Ok, resolved promise)        | `457.02 ns/iter` | `415.01 ns` | `453.97 ns` | `650.50 ns` | `679.01 ns` |
| iter singleReadThenIterator (Ok, resolved promise)  | `322.91 ns/iter` | `291.53 ns` | `320.19 ns` | `454.84 ns` | `474.25 ns` |

| • Async iteration comparison - Ok, resolved wrapper | avg              | min         | p75         | p99         | max         |
| --------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| iter original (Ok, resolved wrapper)                | `476.05 ns/iter` | `438.80 ns` | `475.42 ns` | `622.07 ns` | `629.49 ns` |
| iter implicitAwait (Ok, resolved wrapper)           | `449.58 ns/iter` | `411.30 ns` | `447.97 ns` | `586.51 ns` | `597.70 ns` |
| iter delegate (Ok, resolved wrapper)                | `717.32 ns/iter` | `667.79 ns` | `721.47 ns` | `861.20 ns` | `866.42 ns` |
| iter direct (Ok, resolved wrapper)                  | `415.29 ns/iter` | `380.46 ns` | `417.62 ns` | `543.75 ns` | `554.45 ns` |
| iter thenIterator (Ok, resolved wrapper)            | `719.55 ns/iter` | `655.02 ns` | `713.47 ns` | `961.95 ns` | `  1.02 µs` |
| iter fastThenIterator (Ok, resolved wrapper)        | `606.73 ns/iter` | `558.90 ns` | `609.21 ns` | `751.64 ns` | `755.22 ns` |
| iter singleReadThenIterator (Ok, resolved wrapper)  | `464.82 ns/iter` | `427.90 ns` | `464.86 ns` | `595.51 ns` | `636.30 ns` |

| • Async iteration comparison - Ok, fresh wrapper | avg              | min         | p75         | p99         | max         |
| ------------------------------------------------ | ---------------- | ----------- | ----------- | ----------- | ----------- |
| iter original (Ok, fresh wrapper)                | `713.50 ns/iter` | `606.06 ns` | `768.19 ns` | `896.08 ns` | `927.60 ns` |
| iter implicitAwait (Ok, fresh wrapper)           | `632.33 ns/iter` | `580.04 ns` | `635.30 ns` | `763.55 ns` | `812.73 ns` |
| iter delegate (Ok, fresh wrapper)                | `957.81 ns/iter` | `899.71 ns` | `956.27 ns` | `  1.11 µs` | `  1.11 µs` |
| iter direct (Ok, fresh wrapper)                  | `614.43 ns/iter` | `566.91 ns` | `615.34 ns` | `766.98 ns` | `778.40 ns` |
| iter thenIterator (Ok, fresh wrapper)            | `  1.06 µs/iter` | `980.91 ns` | `  1.07 µs` | `  1.21 µs` | `  1.22 µs` |
| iter fastThenIterator (Ok, fresh wrapper)        | `966.93 ns/iter` | `895.40 ns` | `967.81 ns` | `  1.10 µs` | `  1.11 µs` |
| iter singleReadThenIterator (Ok, fresh wrapper)  | `665.73 ns/iter` | `618.14 ns` | `667.10 ns` | `812.83 ns` | `818.63 ns` |

| • Public async iteration - Err, resolved wrapper | avg              | min         | p75         | p99         | max         |
| ------------------------------------------------ | ---------------- | ----------- | ----------- | ----------- | ----------- |
| public iter original (Err, resolved wrapper)     | `344.00 ns/iter` | `314.42 ns` | `341.59 ns` | `483.24 ns` | `501.38 ns` |
| public iter production (Err, resolved wrapper)   | `158.41 ns/iter` | `139.26 ns` | `157.93 ns` | `278.58 ns` | `292.26 ns` |

| • Public async iteration - Err, fresh wrapper | avg              | min         | p75         | p99         | max         |
| --------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| public iter original (Err, fresh wrapper)     | `358.12 ns/iter` | `324.79 ns` | `353.98 ns` | `502.63 ns` | `523.23 ns` |
| public iter production (Err, fresh wrapper)   | `164.71 ns/iter` | `147.70 ns` | `163.45 ns` | `283.89 ns` | `299.58 ns` |

| • Async iteration comparison - Err, resolved promise | avg              | min         | p75         | p99         | max         |
| ---------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| iter original (Err, resolved promise)                | `216.64 ns/iter` | `193.16 ns` | `215.20 ns` | `334.68 ns` | `357.36 ns` |
| iter implicitAwait (Err, resolved promise)           | `211.18 ns/iter` | `189.29 ns` | `210.07 ns` | `327.24 ns` | `342.05 ns` |
| iter delegate (Err, resolved promise)                | `421.26 ns/iter` | `386.68 ns` | `420.55 ns` | `563.85 ns` | `576.22 ns` |
| iter direct (Err, resolved promise)                  | `183.79 ns/iter` | `162.50 ns` | `181.89 ns` | `297.50 ns` | `323.12 ns` |
| iter thenIterator (Err, resolved promise)            | `344.31 ns/iter` | `313.01 ns` | `343.06 ns` | `472.36 ns` | `483.41 ns` |
| iter fastThenIterator (Err, resolved promise)        | `256.64 ns/iter` | `230.75 ns` | `254.31 ns` | `394.43 ns` | `404.76 ns` |
| iter singleReadThenIterator (Err, resolved promise)  | `194.40 ns/iter` | `174.49 ns` | `193.84 ns` | `317.07 ns` | `335.98 ns` |

| • Async iteration comparison - Err, resolved wrapper | avg              | min         | p75         | p99         | max         |
| ---------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| iter original (Err, resolved wrapper)                | `367.12 ns/iter` | `320.34 ns` | `370.56 ns` | `497.98 ns` | `523.48 ns` |
| iter implicitAwait (Err, resolved wrapper)           | `375.18 ns/iter` | `340.56 ns` | `374.33 ns` | `499.28 ns` | `515.80 ns` |
| iter delegate (Err, resolved wrapper)                | `567.86 ns/iter` | `520.04 ns` | `568.81 ns` | `723.17 ns` | `738.54 ns` |
| iter direct (Err, resolved wrapper)                  | `355.07 ns/iter` | `325.57 ns` | `355.63 ns` | `481.72 ns` | `495.95 ns` |
| iter thenIterator (Err, resolved wrapper)            | `500.36 ns/iter` | `454.53 ns` | `499.75 ns` | `636.46 ns` | `671.00 ns` |
| iter fastThenIterator (Err, resolved wrapper)        | `431.97 ns/iter` | `393.79 ns` | `428.57 ns` | `584.11 ns` | `595.88 ns` |
| iter singleReadThenIterator (Err, resolved wrapper)  | `319.79 ns/iter` | `292.38 ns` | `317.71 ns` | `450.87 ns` | `490.85 ns` |

| • Async iteration comparison - Err, fresh wrapper | avg              | min         | p75         | p99         | max         |
| ------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| iter original (Err, fresh wrapper)                | `357.25 ns/iter` | `322.33 ns` | `354.35 ns` | `492.67 ns` | `511.67 ns` |
| iter implicitAwait (Err, fresh wrapper)           | `356.32 ns/iter` | `325.15 ns` | `355.35 ns` | `480.42 ns` | `487.44 ns` |
| iter delegate (Err, fresh wrapper)                | `549.22 ns/iter` | `506.52 ns` | `552.29 ns` | `671.92 ns` | `705.49 ns` |
| iter direct (Err, fresh wrapper)                  | `339.07 ns/iter` | `311.13 ns` | `339.02 ns` | `458.92 ns` | `472.29 ns` |
| iter thenIterator (Err, fresh wrapper)            | `497.22 ns/iter` | `448.21 ns` | `491.88 ns` | `679.00 ns` | `776.46 ns` |
| iter fastThenIterator (Err, fresh wrapper)        | `407.15 ns/iter` | `370.80 ns` | `407.17 ns` | `550.61 ns` | `567.74 ns` |
| iter singleReadThenIterator (Err, fresh wrapper)  | `325.00 ns/iter` | `295.80 ns` | `324.88 ns` | `452.75 ns` | `471.94 ns` |

| • Formatting            | avg              | min         | p75         | p99         | max         |
| ----------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Some.toString           | ` 12.13 ns/iter` | `  9.86 ns` | ` 11.86 ns` | ` 24.55 ns` | `147.39 ns` |
| Some Symbol.toStringTag | ` 58.20 ns/iter` | ` 51.32 ns` | ` 58.72 ns` | ` 93.01 ns` | `205.87 ns` |
| None.toString           | `  2.59 ns/iter` | `  2.10 ns` | `  2.54 ns` | `  6.55 ns` | ` 17.34 ns` |
| None Symbol.toStringTag | ` 60.97 ns/iter` | ` 50.25 ns` | ` 61.59 ns` | ` 98.27 ns` | `202.24 ns` |
| Ok.toString             | ` 17.10 ns/iter` | ` 12.82 ns` | ` 17.51 ns` | ` 34.66 ns` | `166.41 ns` |
| Ok Symbol.toStringTag   | ` 58.81 ns/iter` | ` 51.61 ns` | ` 59.57 ns` | ` 80.75 ns` | `199.71 ns` |
| Err.toString            | ` 10.76 ns/iter` | `  8.56 ns` | ` 10.62 ns` | ` 18.50 ns` | `142.65 ns` |
| Err Symbol.toStringTag  | ` 59.28 ns/iter` | ` 52.84 ns` | ` 59.58 ns` | ` 83.84 ns` | `209.74 ns` |

| • Synchronous panic paths | avg              | min         | p75         | p99         | max         |
| ------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| None.expect               | `556.57 ns/iter` | `503.24 ns` | `561.00 ns` | `691.05 ns` | `720.87 ns` |
| None.unwrap               | `555.58 ns/iter` | `499.77 ns` | `577.58 ns` | `706.49 ns` | `727.07 ns` |
| Err.expect                | `646.26 ns/iter` | `585.69 ns` | `647.67 ns` | `830.83 ns` | `930.59 ns` |
| Err.unwrap                | `675.31 ns/iter` | `597.86 ns` | `648.35 ns` | `950.40 ns` | `  1.00 µs` |
| Ok.expectErr              | `674.55 ns/iter` | `596.84 ns` | `661.15 ns` | `884.99 ns` | `896.64 ns` |
| Ok.unwrapErr              | `681.98 ns/iter` | `582.57 ns` | `743.81 ns` | `970.19 ns` | `  1.03 µs` |

| • Nested and inactive branches | avg              | min         | p75         | p99         | max         |
| ------------------------------ | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Ok(Err).flatten                | ` 14.37 ns/iter` | ` 12.18 ns` | ` 14.11 ns` | ` 22.27 ns` | `150.08 ns` |
| Err.flatten                    | ` 12.55 ns/iter` | `  9.93 ns` | ` 12.42 ns` | ` 19.59 ns` | `148.86 ns` |
| Some(None).flatten             | ` 19.61 ns/iter` | ` 15.64 ns` | ` 18.91 ns` | ` 49.67 ns` | `158.31 ns` |
| None.flatten                   | `  9.21 ns/iter` | `  7.81 ns` | `  8.85 ns` | ` 17.22 ns` | `133.83 ns` |
| None.xor(None)                 | ` 11.63 ns/iter` | ` 10.26 ns` | ` 11.86 ns` | ` 16.00 ns` | ` 33.59 ns` |
| None.takeIf                    | ` 12.74 ns/iter` | ` 10.50 ns` | ` 12.37 ns` | ` 21.53 ns` | `150.69 ns` |
| Some.filterAsync false         | `383.08 ns/iter` | `344.55 ns` | `382.26 ns` | `518.26 ns` | `698.79 ns` |

| • Unwind error mapping                    | avg              | min         | p75         | p99         | max         |
| ----------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| catchUnwind mapped error                  | `639.59 ns/iter` | `577.63 ns` | `653.48 ns` | `844.84 ns` | `988.81 ns` |
| catchUnwindAsync mapped synchronous throw | `971.95 ns/iter` | `898.61 ns` | `952.39 ns` | `  1.32 µs` | `  1.39 µs` |
| catchUnwindAsync synchronous return       | `377.93 ns/iter` | `343.09 ns` | `375.43 ns` | `514.54 ns` | `599.73 ns` |

| • Async nested branches               | avg              | min         | p75         | p99         | max         |
| ------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| AsyncOption.flatten nested branch 0   | `292.68 ns/iter` | `265.92 ns` | `289.66 ns` | `470.48 ns` | `586.52 ns` |
| AsyncOption.flatten nested branch 1   | `290.90 ns/iter` | `261.35 ns` | `289.90 ns` | `423.99 ns` | `451.04 ns` |
| AsyncOption.flatten nested branch 2   | `279.32 ns/iter` | `238.95 ns` | `279.00 ns` | `398.55 ns` | `425.23 ns` |
| AsyncResult.flatten nested branch 0   | `270.67 ns/iter` | `237.37 ns` | `272.01 ns` | `408.87 ns` | `559.83 ns` |
| AsyncResult.flatten nested branch 1   | `276.55 ns/iter` | `255.63 ns` | `278.97 ns` | `392.39 ns` | `403.05 ns` |
| AsyncResult.flatten nested branch 2   | `254.75 ns/iter` | `234.08 ns` | `256.15 ns` | `372.30 ns` | `391.48 ns` |
| AsyncOption.transpose nested branch 0 | `279.31 ns/iter` | `254.98 ns` | `280.13 ns` | `412.97 ns` | `460.38 ns` |
| AsyncOption.transpose nested branch 1 | `275.49 ns/iter` | `253.45 ns` | `277.72 ns` | `389.67 ns` | `404.86 ns` |
| AsyncOption.transpose nested branch 2 | `276.51 ns/iter` | `251.18 ns` | `276.51 ns` | `404.22 ns` | `443.57 ns` |
| AsyncResult.transpose nested branch 0 | `288.81 ns/iter` | `256.84 ns` | `286.55 ns` | `430.67 ns` | `489.43 ns` |
| AsyncResult.transpose nested branch 1 | `280.92 ns/iter` | `256.32 ns` | `281.15 ns` | `414.08 ns` | `436.95 ns` |
| AsyncResult.transpose nested branch 2 | `287.69 ns/iter` | `262.30 ns` | `288.36 ns` | `429.90 ns` | `448.17 ns` |

| • Async Option initialization contention       | avg              | min         | p75         | p99         | max         |
| ---------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| None.getOrInsertWithAsync concurrent callers   | `485.10 ns/iter` | `438.37 ns` | `484.90 ns` | `624.39 ns` | `722.45 ns` |
| None.getOrInsertWithAsync intervening mutation | `639.94 ns/iter` | `381.00 ns` | `564.00 ns` | `  2.43 µs` | ` 79.01 µs` |

| • Result - fresh wrapper workloads                | avg              | min         | p75         | p99         | max         |
| ------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Err.flatten fresh wrappers with varied payloads   | ` 26.68 ns/iter` | ` 22.24 ns` | ` 25.93 ns` | ` 58.05 ns` | `182.04 ns` |
| Err.transpose fresh wrappers with varied payloads | ` 39.49 ns/iter` | ` 32.24 ns` | ` 38.90 ns` | `140.13 ns` | `193.48 ns` |

| • Async Result - fresh wrapper workloads             | avg              | min         | p75         | p99         | max         |
| ---------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Err.mapAsync fresh wrappers with varied payloads     | `597.25 ns/iter` | `546.38 ns` | `592.73 ns` | `  1.01 µs` | `  1.15 µs` |
| Ok.mapErrAsync fresh wrappers with varied payloads   | `586.66 ns/iter` | `532.21 ns` | `587.14 ns` | `767.95 ns` | `813.01 ns` |
| Err.andThenAsync fresh wrappers with varied payloads | `562.57 ns/iter` | `499.26 ns` | `561.43 ns` | `747.61 ns` | `817.52 ns` |
| Ok.orElseAsync fresh wrappers with varied payloads   | `555.52 ns/iter` | `505.87 ns` | `555.80 ns` | `726.22 ns` | `863.57 ns` |

| • Workloads - synchronous pipelines    | avg              | min         | p75         | p99         | max         |
| -------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Result object pipeline (success heavy) | `162.46 ns/iter` | `121.03 ns` | `165.93 ns` | `304.84 ns` | `511.70 ns` |
| Option object pipeline (success heavy) | `198.48 ns/iter` | `166.25 ns` | `191.89 ns` | `410.88 ns` | `683.20 ns` |
| Result object pipeline (failure heavy) | `162.23 ns/iter` | `137.65 ns` | `157.92 ns` | `279.30 ns` | `340.00 ns` |
| Option object pipeline (failure heavy) | `197.27 ns/iter` | `163.61 ns` | `197.19 ns` | `327.00 ns` | `354.54 ns` |
| Result mixed object chain (eight maps) | `181.98 ns/iter` | `145.46 ns` | `174.01 ns` | `481.68 ns` | `523.41 ns` |
| Option mixed object chain (eight maps) | `292.25 ns/iter` | `248.39 ns` | `290.25 ns` | `460.37 ns` | `562.09 ns` |
| Option escaping mutation cycle         | `125.84 ns/iter` | `105.32 ns` | `121.67 ns` | `243.31 ns` | `351.69 ns` |
| Nested object transpose round trip     | `194.36 ns/iter` | `169.70 ns` | `191.05 ns` | `320.83 ns` | `343.09 ns` |

| • Workloads - structural operands | avg              | min         | p75         | p99         | max         |
| --------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Result structural object operands | `  9.14 ns/iter` | `  8.30 ns` | `  9.03 ns` | ` 13.51 ns` | ` 62.86 ns` |
| Option structural object operands | ` 25.96 ns/iter` | ` 20.48 ns` | ` 25.49 ns` | ` 65.67 ns` | `178.21 ns` |

| • Workloads - async pipelines     | avg              | min         | p75         | p99         | max         |
| --------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Result PromiseLike object operand | `586.40 ns/iter` | `539.24 ns` | `583.76 ns` | `772.69 ns` | `  1.00 µs` |
| Option PromiseLike object operand | `645.40 ns/iter` | `586.37 ns` | `641.44 ns` | `925.19 ns` | `  1.07 µs` |
| AsyncResult mixed object chain    | `  2.77 µs/iter` | `  1.84 µs` | `  2.78 µs` | `  8.49 µs` | `667.46 µs` |
| AsyncOption mixed object chain    | `  2.49 µs/iter` | `  2.38 µs` | `  2.54 µs` | `  2.72 µs` | `  3.17 µs` |

| • Option.fromIter - 10 items, all successful        | avg              | min         | p75         | p99         | max         |
| --------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Option.fromIter (10 items, all successful)          | `179.57 ns/iter` | `151.76 ns` | `180.43 ns` | `322.10 ns` | `399.04 ns` |
| Option hand-written loop (10 items, all successful) | `123.81 ns/iter` | ` 88.43 ns` | `130.47 ns` | `252.88 ns` | `403.11 ns` |

| • Result.fromIter - 10 items, all successful        | avg              | min         | p75         | p99         | max         |
| --------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Result.fromIter (10 items, all successful)          | `165.90 ns/iter` | `135.58 ns` | `166.39 ns` | `314.63 ns` | `472.58 ns` |
| Result hand-written loop (10 items, all successful) | ` 90.81 ns/iter` | ` 74.39 ns` | ` 90.43 ns` | `210.69 ns` | `247.27 ns` |

| • Option.fromIter - 10 items, second item fails        | avg              | min         | p75         | p99         | max         |
| ------------------------------------------------------ | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Option.fromIter (10 items, second item fails)          | ` 62.49 ns/iter` | ` 52.18 ns` | ` 62.27 ns` | `167.46 ns` | `203.37 ns` |
| Option hand-written loop (10 items, second item fails) | ` 44.50 ns/iter` | ` 36.33 ns` | ` 44.19 ns` | `136.88 ns` | `177.40 ns` |

| • Result.fromIter - 10 items, second item fails        | avg              | min         | p75         | p99         | max         |
| ------------------------------------------------------ | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Result.fromIter (10 items, second item fails)          | ` 62.39 ns/iter` | ` 50.45 ns` | ` 63.64 ns` | `166.88 ns` | `201.75 ns` |
| Result hand-written loop (10 items, second item fails) | ` 55.03 ns/iter` | ` 46.49 ns` | ` 55.79 ns` | `163.62 ns` | `195.97 ns` |

| • Option.fromIter - 1000 items, all successful        | avg              | min         | p75         | p99         | max         |
| ----------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Option.fromIter (1000 items, all successful)          | ` 15.99 µs/iter` | ` 15.74 µs` | ` 16.04 µs` | ` 16.10 µs` | ` 16.64 µs` |
| Option hand-written loop (1000 items, all successful) | `  8.63 µs/iter` | `  8.53 µs` | `  8.66 µs` | `  8.74 µs` | `  8.88 µs` |

| • Result.fromIter - 1000 items, all successful        | avg              | min         | p75         | p99         | max         |
| ----------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Result.fromIter (1000 items, all successful)          | ` 14.42 µs/iter` | ` 14.11 µs` | ` 14.50 µs` | ` 14.63 µs` | ` 14.78 µs` |
| Result hand-written loop (1000 items, all successful) | `  6.88 µs/iter` | `  6.64 µs` | `  6.94 µs` | `  7.04 µs` | `  7.24 µs` |

| • Option.fromIter - 1000 items, second item fails        | avg              | min         | p75         | p99         | max         |
| -------------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Option.fromIter (1000 items, second item fails)          | ` 62.78 ns/iter` | ` 51.80 ns` | ` 63.91 ns` | `150.48 ns` | `194.30 ns` |
| Option hand-written loop (1000 items, second item fails) | ` 45.05 ns/iter` | ` 38.42 ns` | ` 44.90 ns` | `133.68 ns` | `167.84 ns` |

| • Result.fromIter - 1000 items, second item fails        | avg              | min         | p75         | p99         | max         |
| -------------------------------------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Result.fromIter (1000 items, second item fails)          | ` 56.17 ns/iter` | ` 48.06 ns` | ` 56.25 ns` | `143.96 ns` | `176.58 ns` |
| Result hand-written loop (1000 items, second item fails) | ` 48.52 ns/iter` | ` 40.99 ns` | ` 48.47 ns` | `138.38 ns` | `177.39 ns` |

| • Option - eq               | avg              | min         | p75         | p99         | max         |
| --------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Some.eq (same payload)      | ` 67.79 ns/iter` | ` 59.77 ns` | ` 69.08 ns` | ` 74.41 ns` | `160.01 ns` |
| Some.eq (different payload) | ` 62.98 ns/iter` | ` 54.52 ns` | ` 64.47 ns` | ` 70.38 ns` | ` 86.03 ns` |
| Some.eq (None)              | ` 12.37 ns/iter` | ` 11.04 ns` | ` 12.59 ns` | ` 16.77 ns` | ` 22.82 ns` |
| Some.eq (custom comparator) | ` 20.64 ns/iter` | ` 17.46 ns` | ` 21.24 ns` | ` 26.79 ns` | ` 42.43 ns` |

| • Result - eq             | avg              | min         | p75         | p99         | max         |
| ------------------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| Ok.eq (same payload)      | ` 62.60 ns/iter` | ` 54.18 ns` | ` 64.12 ns` | ` 68.48 ns` | ` 78.52 ns` |
| Ok.eq (different payload) | ` 62.98 ns/iter` | ` 54.49 ns` | ` 64.49 ns` | ` 68.87 ns` | ` 81.57 ns` |
| Ok.eq (Err)               | ` 13.06 ns/iter` | ` 10.89 ns` | ` 13.23 ns` | ` 16.77 ns` | ` 24.20 ns` |
| Ok.eq (custom comparator) | ` 17.86 ns/iter` | ` 15.54 ns` | ` 18.15 ns` | ` 23.29 ns` | ` 48.91 ns` |

| • Direct iteration | avg              | min         | p75         | p99         | max         |
| ------------------ | ---------------- | ----------- | ----------- | ----------- | ----------- |
| for...of Some      | ` 14.31 ns/iter` | ` 11.28 ns` | ` 13.72 ns` | ` 32.74 ns` | `154.66 ns` |
| for...of None      | `  5.50 ns/iter` | `  4.73 ns` | `  5.53 ns` | `  7.99 ns` | ` 24.18 ns` |
| for...of Ok        | ` 13.61 ns/iter` | ` 10.24 ns` | ` 12.48 ns` | ` 39.19 ns` | `188.39 ns` |
| for...of Err       | `  4.88 ns/iter` | `  4.55 ns` | `  4.86 ns` | `  6.56 ns` | ` 28.18 ns` |

| • Printing        | avg              | min         | p75         | p99         | max         |
| ----------------- | ---------------- | ----------- | ----------- | ----------- | ----------- |
| util.inspect Some | `674.73 ns/iter` | `412.00 ns` | `642.00 ns` | `  2.52 µs` | `129.62 µs` |
| util.inspect Ok   | `370.95 ns/iter` | `327.25 ns` | `364.52 ns` | `686.82 ns` | `753.85 ns` |

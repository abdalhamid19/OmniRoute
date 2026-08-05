# Kimi K3 Performance Report (Live Tests)

Tested 19 Kimi K3 variants across multiple providers in OmniRoute. Parallel subagents and batch processing were used to complete the task quickly.

## Performance Leaderboard (Working Models)

| Rank | Model Name                              | Status | Latency  | Result  |
| :--: | :-------------------------------------- | :----: | :------: | :------ |
|  🥇  | **baseten/moonshotai/Kimi-K3**          |   OK   | **4.8s** | Correct |
|  🥈  | **tokenrouter/moonshotai/kimi-k3-free** |   OK   |  15.9s   | Correct |
|  🥉  | **trk/moonshotai/kimi-k3-free**         |   OK   |  19.9s   | Correct |
|  4   | blackbox/blackboxai/moonshotai/kimi-k3  |   OK   |  59.8s   | Correct |
|  5   | cometapi/kimi-k3                        |   OK   |  81.1s   | Correct |
|  6   | bb/blackboxai/moonshotai/kimi-k3        |   OK   |  90.1s   | Correct |

## Connectivity Issues (Failed Models)

| Model Category | Error | Count | Typical Cause |
|:---|:---|:---:|:---|
| **BazaarLink / Bzl** | 502 / 402 / 404 | 8 | Upstream connection or payment required |
| **Blackbox Variants** | 500 / 503 | 2 | Server error or unavailable |
| **KC / KiloCode** | 402 / 429 | 2 | Payment required or rate limit |
| **OpenAI Compatible** | Timeout | 1 | No response within 120s |

## Conclusion
The **Baseten** provider offers the best latency (4.8s) for Kimi K3. The **free** variants from tokenrouter/trk are also very reliable with decent latency (~17s).

*Report generated at: 2026-08-05*

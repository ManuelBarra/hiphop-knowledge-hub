// ════════════════════════════════════════════════════════════════
// Bar Analyzer Web Worker
// Offloads heavy NLP processing to a separate thread
// Communication via JSON.stringify/parse for optimal V8 perf
// ════════════════════════════════════════════════════════════════

import { runAnalysis } from './analysis-pipeline'
import type { AnalyzeRequest, AnalyzeResponse } from './types'

self.onmessage = (event: MessageEvent<string>) => {
  try {
    const message: AnalyzeRequest = JSON.parse(event.data)

    if (message.type === 'analyze') {
      const result = runAnalysis(message.text, message.settings)

      // Serialize Maps to arrays for JSON transfer
      const response: AnalyzeResponse = {
        type: 'result',
        result: {
          ...result,
          rhymeClusters: [...result.rhymeClusters.entries()],
          clusterColors: [...result.clusterColors.entries()],
        },
      }

      self.postMessage(JSON.stringify(response))
    }
  } catch (error) {
    self.postMessage(JSON.stringify({
      type: 'error',
      error: error instanceof Error ? error.message : 'Unknown error',
    }))
  }
}

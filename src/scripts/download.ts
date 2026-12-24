/** Loads the first of the addresses that works. Progress goes from 0 to 1. */
export async function download(
  urls: readonly string[],
  size: number,
  signal: AbortSignal,
  onProgress: (progress: number) => void,
): Promise<ArrayBuffer> {
  let error: unknown
  for (const url of urls) {
    try {
      const response = await fetch(url, { signal })
      if (!response.ok || !response.body) {
        throw new Error(`${response.status}: ${url}`)
      }
      let loaded = 0
      const counter = new TransformStream<Uint8Array, Uint8Array>({
        transform(chunk, controller) {
          loaded += chunk.length
          // Content-Length can be the compressed size, so this uses the known one
          onProgress(Math.min(loaded / size, 1))
          controller.enqueue(chunk)
        },
      })
      const body = response.body.pipeThrough(counter)
      return await new Response(body).arrayBuffer()
    } catch (e) {
      signal.throwIfAborted()
      error = e
    }
  }
  throw error
}

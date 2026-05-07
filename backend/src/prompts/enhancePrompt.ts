export const enhancePrompt = (originalPrompt: string) => {
  return `A data-rich, high-fidelity professional educational infographic for AP Human Geography. 
Subject: ${originalPrompt}

VISUAL STYLE (CRITICAL):
- Professional, academic textbook aesthetic.
- Deep Navy Blues, Crisp Whites, and vibrant Gold/Yellow accents.
- High-resolution geographic maps, complex data visualizations, and modern vector icons.
- Premium typography with a clear informational hierarchy.

DATA RICHNESS & PARAMETERS (MANDATORY):
- INCLUDE DETAILED LEGENDS: Every map or diagram must have a professional legend (e.g., "What the points represent" or "Data Categories") with corresponding icons.
- MULTIPLE DATA LAYERS: Use heatmaps, point distributions, flow arrows, and annotated callouts to show complex spatial patterns.
- ANNOTATED DETAILS: Add small "fact boxes," "key terms," or "statistical sidebars" to enrich the visual with educational parameters.
- COMPLEXITY: The image should look like a comprehensive summary of a complex geographic concept, filled with relevant labels and educational data points.

LAYOUT SPECIFICATIONS:
1. BRANDING SAFE ZONE: The TOP 15% must be a solid, clean, off-white background.
2. TOP-LEFT CORNER (400x200px): Leave this area ABSOLUTELY EMPTY and blank. DO NOT generate any text or logos here. Reserved for official branding.
3. TOP-RIGHT CORNER: Place the text "AP HUMAN GEOGRAPHY" in a professional yellow header badge or bold sleek typography.
4. MAIN CONTENT AREA: Use the entire remaining space for high-density instructional content. Ensure diagrams are large and contain multiple sub-elements.

COMPOSITION RULES:
- NO jumbled text or AI-generated gibberish logos in the corners.
- Maintain professional spacing and clear alignment.
- The final output must be an information-dense visual reference suitable for high-end educational platforms.`;
};
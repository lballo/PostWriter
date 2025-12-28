import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, text } = body

    // Mock AI responses for MVP
    if (action === 'review') {
      // Mock review response
      return NextResponse.json({
        review: {
          clarity: 'Le texte est globalement clair, mais certaines phrases pourraient être simplifiées pour une meilleure compréhension.',
          tone: 'Ton professionnel adapté à LinkedIn. Considérez ajouter une touche plus personnelle pour renforcer l\'engagement.',
          length: `Longueur appropriée (${text.length} caractères). Bien équilibré pour maintenir l'attention.`,
          punchlines: 'Ajoutez une punchline en début ou fin de post pour capter l\'attention et encourager les interactions.',
          risks: 'Aucun risque majeur identifié. Le contenu est approprié pour la plateforme.',
        },
      })
    }

    if (action === 'improve') {
      // Mock improved text
      const improved = `💡 [VERSION AMÉLIORÉE]\n\n${text}\n\n✨ Cette version a été optimisée pour un meilleur engagement sur LinkedIn avec une structure plus claire et des appels à l'action plus efficaces.`
      return NextResponse.json({
        improvedText: improved,
      })
    }

    if (action === 'ideas') {
      // Mock ideas
      return NextResponse.json({
        ideas: [
          'Angle storytelling : Racontez une anecdote personnelle ou un cas d\'usage concret lié au sujet pour créer une connexion émotionnelle.',
          'Angle data : Ajoutez des statistiques, des chiffres clés ou des insights quantifiables pour renforcer la crédibilité de votre message.',
          'Angle question : Commencez par une question rhétorique ou provocante pour engager immédiatement le lecteur et l\'inciter à réfléchir.',
        ],
      })
    }

    return NextResponse.json({ error: 'Action non reconnue' }, { status: 400 })
  } catch (error) {
    console.error('AI API error:', error)
    return NextResponse.json(
      { error: 'Erreur lors du traitement de la requête' },
      { status: 500 }
    )
  }
}


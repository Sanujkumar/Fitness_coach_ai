import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { text, voice = 'alloy', sectionType } = await request.json();

    if (!text) {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    // Check if ElevenLabs API key is configured
    if (process.env.ELEVENLABS_API_KEY) {
      return await generateElevenLabsTTS(text, sectionType);
    }

    // Fallback to OpenAI TTS if available
    if (process.env.OPENAI_API_KEY) {
      return await generateOpenAITTS(text, voice);
    }

    return NextResponse.json(
      { error: 'No TTS API configured. Please add ELEVENLABS_API_KEY or OPENAI_API_KEY to .env.local' },
      { status: 500 }
    );

  } catch (error: any) {
    console.error('Error generating TTS:', error);
    return NextResponse.json(
      {
        error: 'Failed to generate speech',
        details: error.message
      },
      { status: 500 }
    );
  }
}

async function generateElevenLabsTTS(text: string, sectionType?: string) {
  try {
    // ElevenLabs voice IDs (you can customize these)
    const voiceIds: Record<string, string> = {
      workout: '21m00Tcm4TlvDq8ikWAM', // Rachel - energetic
      diet: 'AZnzlk1XvdvUeBnXmlld', // Domi - calm
      default: '21m00Tcm4TlvDq8ikWAM'
    };

    const voiceId = voiceIds[sectionType || 'default'] || voiceIds.default;

    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
      {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': process.env.ELEVENLABS_API_KEY || '',
        },
        body: JSON.stringify({
          text,
          model_id: 'eleven_monolingual_v1',
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75
          }
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`ElevenLabs API error: ${response.statusText}`);
    }

    const audioBuffer = await response.arrayBuffer();

    return new NextResponse(audioBuffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': audioBuffer.byteLength.toString(),
      },
    });

  } catch (error) {
    console.error('ElevenLabs TTS error:', error);
    throw error;
  }
}

async function generateOpenAITTS(text: string, voice: string) {
  try {
    const response = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'tts-1',
        input: text,
        voice: voice, // alloy, echo, fable, onyx, nova, shimmer
        speed: 1.0
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI TTS API error: ${response.statusText}`);
    }

    const audioBuffer = await response.arrayBuffer();

    return new NextResponse(audioBuffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': audioBuffer.byteLength.toString(),
      },
    });

  } catch (error) {
    console.error('OpenAI TTS error:', error);
    throw error;
  }
}

// CORS support
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

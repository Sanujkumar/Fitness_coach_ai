import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { name, type, description } = await request.json();

    if (!name || !type) {
      return NextResponse.json(
        { error: 'Name and type (exercise or meal) are required' },
        { status: 400 }
      );
    }

    // Build the prompt based on type
    const prompt = type === 'exercise'
      ? buildExercisePrompt(name, description)
      : buildMealPrompt(name, description);

    console.log('Generating image with Pollinations.ai:', prompt);

    // Generate image using Pollinations.ai (completely free, no API key needed)
    // Generate a seed based on the name for consistency
    const seed = Math.abs(name.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0));

    // URL format: https://image.pollinations.ai/prompt/{encoded_prompt}
    const encodedPrompt = encodeURIComponent(prompt);
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&seed=${seed}&nologo=true&enhance=true`;

    console.log('Generated image URL:', imageUrl);

    // Return immediately - Pollinations.ai generates on-the-fly when image is accessed
    return NextResponse.json({
      success: true,
      imageUrl,
      prompt,
      type,
      name,
      generatedAt: new Date().toISOString(),
    });

  } catch (error: any) {
    console.error('Error generating image:', error);

    return NextResponse.json(
      {
        error: 'Failed to generate image',
        details: error.message
      },
      { status: 500 }
    );
  }
}

function buildExercisePrompt(exerciseName: string, description?: string): string {
  // Create realistic gym environment prompt for exercises
  const basePrompt = `High quality realistic photograph of a fit person performing ${exerciseName} exercise in a modern gym environment`;

  const details = [
    'professional gym lighting',
    'cinematic composition',
    'proper form and technique',
    'clean modern equipment',
    'motivational atmosphere',
    'sharp focus',
    'professional fitness photography style'
  ];

  // Add specific notes if provided
  if (description) {
    details.push(`ensuring ${description.toLowerCase()}`);
  }

  return `${basePrompt}, ${details.join(', ')}, 8k quality, no text or watermarks`;
}

function buildMealPrompt(mealName: string, description?: string): string {
  // Create professional food photography prompt for meals
  const mealDescription = description || mealName;

  const basePrompt = `Professional food photography of ${mealDescription}`;

  const details = [
    'healthy fitness meal style',
    'clean eating presentation',
    'natural lighting',
    'overhead or 45-degree angle',
    'white or wooden table background',
    'garnished beautifully',
    'vibrant fresh colors',
    'appetizing composition',
    'restaurant quality plating',
    'macro nutrients visible'
  ];

  return `${basePrompt}, ${details.join(', ')}, high resolution, professional food styling, no text or watermarks`;
}

// Alternative prompts for different styles
export function buildExercisePromptAlternative(exerciseName: string): string {
  return `A professional fitness instructor demonstrating ${exerciseName} with perfect form, in a well-lit modern gym with premium equipment, editorial fitness magazine photography style, Canon EOS R5, 85mm lens, natural gym lighting, high detail, 8k`;
}

export function buildMealPromptAlternative(mealName: string): string {
  return `Gourmet healthy meal: ${mealName}, professional food photography, fitness nutrition style, perfectly plated on ceramic dish, natural window lighting, shallow depth of field, Pinterest food aesthetic, 4k resolution`;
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

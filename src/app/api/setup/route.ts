import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const preSetupPhoto = formData.get('preSetupPhoto');
    const postSetupPhoto = formData.get('postSetupPhoto');
    const notes = formData.get('notes');

    const validImage = (file: FormDataEntryValue | null): file is File =>
      file instanceof File && file.type.startsWith('image/') && file.size > 0 && file.size <= 10 * 1024 * 1024;
    if (!validImage(preSetupPhoto) || !validImage(postSetupPhoto)) {
      return NextResponse.json(
        { message: 'Add two images smaller than 10 MB each.' },
        { status: 400 }
      );
    }
    if (typeof notes === 'string' && notes.length > 5000) {
      return NextResponse.json({ message: 'Notes must be 5,000 characters or fewer.' }, { status: 400 });
    }

    // This prototype acknowledges the upload but does not retain media on a server.
    return NextResponse.json(
      { message: 'Setup photos and notes uploaded successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Setup error:', error);
    return NextResponse.json(
      { message: 'Setup upload failed' },
      { status: 500 }
    );
  }
}

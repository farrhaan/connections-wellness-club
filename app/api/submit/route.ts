import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
    try {
        const formId = process.env.FORM_ID

        if (!formId) {
            return NextResponse.json({ error: 'Missing formId' }, { status: 400 })
        }

        const formData = await request.formData()

        const response = await fetch(`https://submit-form.com/${formId}`, {
            method: 'POST',
            body: formData,
            headers: {
                accept: 'application/json'
            }
        })

        if (!response.ok && response.status !== 202 && response.status !== 204) {
            const text = await response.text().catch(() => '')
            console.error('submit-form proxy failed', response.status, text)
            return NextResponse.json({ error: 'Submission failed' }, { status: response.status || 500 })
        }

        return NextResponse.json({ success: true }, { status: 200 })
    } catch (error) {
        console.error('submit-form proxy error', error)
        return NextResponse.json({ error: 'Submission failed' }, { status: 500 })
    }
}

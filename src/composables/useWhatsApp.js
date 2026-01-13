export function useWhatsApp() {
    const redirectToWhatsApp = (formData) => {
        // Replace this with the actual manager's number
        // Format: Country code + number (no spaces, no +)
        // Example: 33123456789 for France (+33)
        const phoneNumber = '33123456789'

        const text = `
*Nouveau Contact depuis le Site Web*
--------------------------------
*Nom:* ${formData.name}
*Email:* ${formData.email}
*Type de Projet:* ${formData.projectType}
*Budget Estimé:* ${formData.budget ? formData.budget + ' €' : 'Non précisé'}

*Message:*
${formData.message}
    `.trim()

        const encodedText = encodeURIComponent(text)
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`

        window.open(whatsappUrl, '_blank')
    }

    return {
        redirectToWhatsApp
    }
}

/**
 * Masks an email address, showing the first few characters and the domain.
 * e.g., submissions@pitchfork.com -> sub...@pitchfork.com
 */
export const maskEmail = (email: string): string => {
    if (!email || !email.includes('@')) {
        return 'em...@...';
    }
    const [user, domain] = email.split('@');
    const maskedUser = user.length > 3 ? user.substring(0, 3) + '...' : user + '...';
    return `${maskedUser}@${domain}`;
};

/**
 * Masks a phone number.
 * e.g., 212-555-0101 -> 212-***-**01
 */
export const maskPhone = (phone: string): string => {
    if (!phone) {
        return '***-***-****';
    }
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length < 10) {
        return '***-***-****';
    }
    return `${cleaned.substring(0, 3)}-***-**${cleaned.substring(cleaned.length - 2)}`;
}

/**
 * A helper function that takes an entry and a user role,
 * and returns the contact info, masked if the role is FREE.
 */
export const maskContactInfo = (entry: any, role: string) => {
    const isFree = role === 'FREE';
    return {
        email: isFree && entry.email ? maskEmail(entry.email) : entry.email,
        phone: isFree && entry.phone ? maskPhone(entry.phone) : entry.phone,
    };
};
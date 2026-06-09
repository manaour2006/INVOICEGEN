import React from 'react';
import { AlertTriangle, Copy, Check, Terminal, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FirebaseErrorFallback({ error }) {
    const [copied, setCopied] = React.useState(null);

    const envVars = [
        { name: 'VITE_FIREBASE_API_KEY', desc: 'Firebase Web API Key' },
        { name: 'VITE_FIREBASE_AUTH_DOMAIN', desc: 'Auth domain (e.g. app.firebaseapp.com)' },
        { name: 'VITE_FIREBASE_PROJECT_ID', desc: 'Project Unique Identifier' },
        { name: 'VITE_FIREBASE_STORAGE_BUCKET', desc: 'Storage bucket url' },
        { name: 'VITE_FIREBASE_MESSAGING_SENDER_ID', desc: 'Sender ID for cloud messaging' },
        { name: 'VITE_FIREBASE_APP_ID', desc: 'Application ID' },
        { name: 'VITE_FIREBASE_MEASUREMENT_ID', desc: 'Analytics ID (Optional)' }
    ];

    const copyToClipboard = (text, name) => {
        navigator.clipboard.writeText(text);
        setCopied(name);
        setTimeout(() => setCopied(null), 2000);
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #121214 0%, #1a1a24 100%)',
            padding: '32px',
            color: '#f4f4f7',
            fontFamily: "'Outfit', 'Inter', system-ui, -apple-system, sans-serif"
        }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                style={{
                    width: '100%',
                    maxWidth: '640px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '24px',
                    padding: '40px',
                    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)',
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                {/* Visual Glow */}
                <div style={{
                    position: 'absolute',
                    top: '-10%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '300px',
                    height: '150px',
                    background: 'radial-gradient(circle, rgba(239, 68, 68, 0.15) 0%, rgba(239, 68, 68, 0) 70%)',
                    pointerEvents: 'none'
                }} />

                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '36px', position: 'relative' }}>
                    <motion.div
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
                        style={{
                            width: '64px',
                            height: '64px',
                            borderRadius: '50%',
                            background: 'rgba(239, 68, 68, 0.1)',
                            border: '1px solid rgba(239, 68, 68, 0.2)',
                            margin: '0 auto 20px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#ef4444'
                        }}
                    >
                        <AlertTriangle size={32} />
                    </motion.div>
                    <h1 style={{ fontSize: '26px', fontWeight: '700', marginBottom: '12px', color: '#fff', letterSpacing: '-0.02em' }}>
                        Firebase Configuration Required
                    </h1>
                    <p style={{ color: '#a1a1b5', fontSize: '15px', lineHeight: '1.6', maxWidth: '480px', margin: '0 auto' }}>
                        The website could not initialize because the necessary environment variables are missing or invalid.
                    </p>
                </div>

                {/* Info Box */}
                <div style={{
                    background: 'rgba(0, 0, 0, 0.2)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '16px',
                    padding: '20px',
                    marginBottom: '32px'
                }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                        <Terminal size={18} style={{ color: '#3b82f6', marginTop: '3px' }} />
                        <div style={{ flex: 1 }}>
                            <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#fff', marginBottom: '6px' }}>Error Details</h3>
                            <p style={{ fontFamily: 'monospace', fontSize: '13px', color: '#e4e4e7', margin: 0, wordBreak: 'break-word', lineHeight: '1.4' }}>
                                {error?.message || String(error)}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Actionable List */}
                <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#a1a1b5', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Required Environment Variables
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                    {envVars.map((env, i) => (
                        <motion.div
                            key={env.name}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * i + 0.3 }}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                background: 'rgba(255, 255, 255, 0.02)',
                                border: '1px solid rgba(255, 255, 255, 0.04)',
                                borderRadius: '12px',
                                padding: '12px 18px',
                                transition: 'background 0.2s'
                            }}
                            whileHover={{ background: 'rgba(255, 255, 255, 0.04)' }}
                        >
                            <div>
                                <div style={{ fontSize: '14px', fontFamily: 'monospace', fontWeight: 'bold', color: '#60a5fa' }}>
                                    {env.name}
                                </div>
                                <div style={{ fontSize: '12px', color: '#71717a', marginTop: '2px' }}>
                                    {env.desc}
                                </div>
                            </div>
                            <button
                                onClick={() => copyToClipboard(env.name, env.name)}
                                style={{
                                    padding: '8px',
                                    borderRadius: '8px',
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    color: copied === env.name ? '#10b981' : '#a1a1b5',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {copied === env.name ? <Check size={14} /> : <Copy size={14} />}
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* Instructions */}
                <div style={{
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                    paddingTop: '24px',
                    fontSize: '14px',
                    lineHeight: '1.6',
                    color: '#a1a1b5'
                }}>
                    <h4 style={{ color: '#fff', fontWeight: '600', marginBottom: '8px' }}>How to fix:</h4>
                    <ol style={{ paddingLeft: '20px', margin: '0 0 16px 0' }}>
                        <li style={{ marginBottom: '8px' }}>
                            Go to your hosting provider's dashboard (e.g. <strong>Vercel</strong>, <strong>Netlify</strong>, or <strong>GitHub Pages</strong>).
                        </li>
                        <li style={{ marginBottom: '8px' }}>
                            Find the <strong>Environment Variables</strong> section under your project settings.
                        </li>
                        <li>
                            Add each variable listed above with its corresponding value from your Firebase console.
                        </li>
                    </ol>
                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
                        <a
                            href="https://firebase.google.com/docs/web/setup"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                color: '#3b82f6',
                                fontWeight: '500',
                                fontSize: '13px',
                                borderBottom: '1px solid transparent',
                                transition: 'all 0.2s'
                            }}
                            onMouseEnter={(e) => e.target.style.borderBottom = '1px solid #3b82f6'}
                            onMouseLeave={(e) => e.target.style.borderBottom = '1px solid transparent'}
                        >
                            Read Firebase Setup Guide <ExternalLink size={14} />
                        </a>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

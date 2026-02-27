export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <h1 className="text-8xl font-black text-gold-gradient mb-4">404</h1>
            <h2 className="text-3xl font-heading mb-6">Lost in the Empire</h2>
            <p className="text-white/60 mb-8 max-w-md">
                The realm you are looking for does not exist or has been lost to time.
            </p>
            <a href="/" className="btn-gold">Return to Capital</a>
        </div>
    );
}

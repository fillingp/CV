
import React from 'react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
    if (!isOpen) {
        return null;
    }

    return (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fadeIn"
            onClick={onClose}
        >
            <div 
                className="relative m-auto p-0.5 w-[95%] md:w-4/5 max-w-3xl rounded-3xl bg-gradient-to-tr from-[#dd8448]/50 via-transparent to-[#dd8448]/50 animate-slideIn"
                onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside content
            >
                <div className="relative bg-[#181818] p-4 md:p-5 border-2 border-[#dd8448] rounded-3xl text-center">
                    <span 
                        className="absolute top-2 right-4 text-gray-500 text-4xl font-bold hover:text-[#dd8448] focus:text-[#dd8448] cursor-pointer transition-colors duration-300 z-10"
                        onClick={onClose}
                    >
                        &times;
                    </span>
                    {children}
                </div>
            </div>
        </div>
    );
};

// Add keyframes for animations in tailwind.config.js if it existed.
// Since we're using the CDN, we'll rely on the browser seeing these animations.
// A style tag is a workaround for CDN usage.
const animationStyles = `
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}
@keyframes slideIn {
    from { transform: translateY(-50px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
}
.animate-fadeIn { animation: fadeIn 0.5s ease-out forwards; }
.animate-slideIn { animation: slideIn 0.5s ease-out forwards; }
`;

const styleSheet = document.createElement("style");
styleSheet.innerText = animationStyles;
document.head.appendChild(styleSheet);


export default Modal;

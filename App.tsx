
import React, { useState, useCallback } from 'react';
import CVCard from './components/CVCard';
import Modal from './components/Modal';
import CoverLetterGenerator from './components/CoverLetterGenerator';

const App: React.FC = () => {
    const [isPhotoModalOpen, setPhotoModalOpen] = useState(false);
    const [isMapModalOpen, setMapModalOpen] = useState(false);
    const [isCoverLetterModalOpen, setCoverLetterModalOpen] = useState(false);

    const openPhotoModal = useCallback(() => setPhotoModalOpen(true), []);
    const closePhotoModal = useCallback(() => setPhotoModalOpen(false), []);
    const openMapModal = useCallback(() => setMapModalOpen(true), []);
    const closeMapModal = useCallback(() => setMapModalOpen(false), []);
    const openCoverLetterModal = useCallback(() => setCoverLetterModalOpen(true), []);
    const closeCoverLetterModal = useCallback(() => setCoverLetterModalOpen(false), []);


    return (
        <div className="bg-[#1f1f1f] text-gray-100 min-h-screen h-screen w-full flex flex-row items-center justify-center gap-4 flex-wrap overflow-auto p-4 md:p-8 md:overflow-hidden">
            <CVCard 
                onNameClick={openPhotoModal}
                onAddressClick={openMapModal}
                onCoverLetterClick={openCoverLetterModal}
            />

            <Modal isOpen={isPhotoModalOpen} onClose={closePhotoModal}>
                 <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
                    <div className="w-full md:w-1/2 flex-shrink-0">
                        <img src="https://i.postimg.cc/sXSnBWsS/490472551-1191059652424114-9061197996141791925-n.jpg" alt="Fotografie František Kalášek" className="w-full h-auto max-h-[70vh] object-contain rounded-2xl border border-[#dd8448]/30" />
                    </div>
                    <div className="md:w-1/2 text-left text-gray-300">
                        <h3 className="text-2xl font-semibold text-[#dd8448] mb-3" style={{ textShadow: '0 0 5px #dd8448' }}>My Philosophy</h3>
                        <p className="italic text-lg mb-4">"Bridge the gap, create the world."</p>
                        <p className="mb-4 opacity-90">We envision a world where boundaries are transcended and cultures are united by creativity.</p>
                        <p className="opacity-90">We thank you for being part of our universe.</p>
                        <p className="text-right text-gray-500 mt-4">- Filling Pieces</p>
                    </div>
                </div>
            </Modal>

            <Modal isOpen={isMapModalOpen} onClose={closeMapModal}>
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!m12!1m3!1d2583.1322214646434!2d16.168501988854974!3d49.651807900000016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470d9bb2f0af821d%3A0x2b7910342f785860!2zRnJhbnRpxaFlayBLYWzDocWhZWs!5e0!3m2!1scs!2scz!4v1760547640658!5m2!1scs!2scz" 
                    className="w-full h-[60vh] md:h-[60vh] rounded-2xl border border-[#dd8448]/30" 
                    allowFullScreen={true}
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade">
                </iframe>
            </Modal>

            <Modal isOpen={isCoverLetterModalOpen} onClose={closeCoverLetterModal}>
                <CoverLetterGenerator />
            </Modal>
        </div>
    );
};

export default App;

import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Upload, Calendar, CheckCircle, Gift, Layers, Palette, Truck } from 'lucide-react';
import Button from '../components/Button';
import { Page, BuilderState } from '../types';
import { WHATSAPP_NUMBER, OCCASIONS, FLAVORS, FILLINGS, FROSTINGS } from '../constants';

interface BuilderProps {
  onNavigate: (page: Page) => void;
}

const steps = [
  { id: 1, title: 'Occasion', icon: <Gift size={20} className="md:w-6 md:h-6" /> },
  { id: 2, title: 'Flavor', icon: <Layers size={20} className="md:w-6 md:h-6" /> },
  { id: 3, title: 'Finish', icon: <Palette size={20} className="md:w-6 md:h-6" /> },
  { id: 4, title: 'Delivery', icon: <Truck size={20} className="md:w-6 md:h-6" /> },
];

const Builder: React.FC<BuilderProps> = ({ onNavigate }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<BuilderState>({
    occasion: OCCASIONS[0],
    size: '1kg',
    layers: 1,
    flavor: FLAVORS[0],
    filling: FILLINGS[0],
    frosting: FROSTINGS[0],
    decorationNotes: '',
    deliveryDate: '',
    contactName: '',
    contactPhone: '',
  });

  const handleNext = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  };

  const handleBack = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleChange = (field: keyof BuilderState, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const sendWhatsApp = () => {
    const text = `
*New Custom Cake Inquiry* 🎂
------------------------
*Occasion:* ${formData.occasion}
*Size:* ${formData.size} (${formData.layers} Layers)
*Flavor:* ${formData.flavor}
*Filling:* ${formData.filling}
*Frosting:* ${formData.frosting}
*Notes:* ${formData.decorationNotes}
------------------------
*Delivery:* ${formData.deliveryDate}
*Contact:* ${formData.contactName} (${formData.contactPhone})
    `.trim();

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-cream min-h-screen py-10 md:py-16">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="text-center mb-10 md:mb-16 animate-fade-in-up">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-textDark mb-3 md:mb-4">Cake Builder</h1>
          <p className="text-mutedText text-base md:text-xl">Design your dream cake in 4 simple steps.</p>
        </div>

        {/* Stepper */}
        <div className="bg-white rounded-3xl p-4 md:p-8 shadow-sm border border-stone-100 mb-8 md:mb-10 sticky top-[72px] md:top-28 z-30">
          <div className="flex items-center justify-between relative px-2 md:px-4">
            {/* Connecting Line */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 md:h-1.5 bg-stone-100 rounded-full -z-10"></div>
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 md:h-1.5 bg-primary rounded-full -z-10 transition-all duration-500"
              style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            ></div>

            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center bg-white px-2 md:px-4">
                <div 
                  className={`w-10 h-10 md:w-16 md:h-16 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                    currentStep >= step.id 
                      ? 'bg-primary text-white shadow-glow scale-110' 
                      : 'bg-white text-stone-300 border-2 md:border-4 border-stone-200'
                  }`}
                >
                  {currentStep > step.id ? <CheckCircle size={20} className="md:w-8 md:h-8" /> : step.icon}
                </div>
                <span className={`text-[10px] md:text-sm mt-2 md:mt-3 font-bold uppercase tracking-widest transition-colors ${currentStep >= step.id ? 'text-primary' : 'text-stone-400'}`}>
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-card border border-stone-100 overflow-hidden relative min-h-[400px]">
          <div className="p-6 md:p-16">
            
            {/* Step 1: Occasion & Size */}
            {currentStep === 1 && (
              <div className="space-y-8 md:space-y-10 animate-fade-in">
                <div>
                  <label className="block text-xl md:text-2xl font-bold text-textDark mb-4 md:mb-6">What's the occasion?</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
                    {OCCASIONS.map((occ) => (
                      <button
                        key={occ}
                        onClick={() => handleChange('occasion', occ)}
                        className={`py-3 px-4 md:py-5 md:px-6 rounded-2xl text-sm md:text-lg font-medium border-2 transition-all hover:scale-[1.02] ${
                          formData.occasion === occ 
                            ? 'border-primary bg-primary/5 text-primary shadow-md' 
                            : 'border-stone-100 text-mutedText hover:border-primary/30 hover:bg-stone-50'
                        }`}
                      >
                        {occ}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6 md:p-8 bg-stone-50 rounded-3xl border border-stone-100">
                  <div className="mb-8">
                    <label className="block text-xl md:text-2xl font-bold text-textDark mb-4 md:mb-6">Cake Size (Weight)</label>
                    <div className="flex flex-wrap gap-3 md:gap-5">
                      {['500g', '1kg', '2kg', '3kg+'].map((size) => (
                        <label key={size} className="flex-grow md:flex-grow-0 flex items-center justify-center md:justify-start gap-4 cursor-pointer bg-white px-6 py-4 md:px-8 md:py-5 rounded-2xl border border-stone-200 shadow-sm hover:border-primary transition-all hover:-translate-y-1">
                          <input 
                            type="radio" 
                            name="size" 
                            checked={formData.size === size}
                            onChange={() => handleChange('size', size)}
                            className="w-5 h-5 md:w-6 md:h-6 text-primary focus:ring-primary accent-primary"
                          />
                          <span className="text-textDark font-bold text-base md:text-lg">{size}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                     <label className="block text-xl md:text-2xl font-bold text-textDark mb-4 md:mb-6">Number of Layers: {formData.layers}</label>
                     <div className="flex items-center gap-4 md:gap-6 p-4 bg-white rounded-2xl border border-stone-200">
                        <span className="text-base md:text-lg font-bold text-mutedText">1</span>
                        <input 
                            type="range" 
                            min="1" 
                            max="4" 
                            value={formData.layers} 
                            onChange={(e) => handleChange('layers', parseInt(e.target.value))}
                            className="w-full h-2 md:h-3 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-primary"
                        />
                        <span className="text-base md:text-lg font-bold text-mutedText">4</span>
                     </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Flavor */}
            {currentStep === 2 && (
              <div className="space-y-8 md:space-y-10 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                  <div>
                    <label className="block text-xl md:text-2xl font-bold text-textDark mb-4 md:mb-5">Base Flavor</label>
                    <div className="space-y-3 max-h-[300px] md:max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                      {FLAVORS.map(f => (
                         <label key={f} className={`flex items-center justify-between p-4 md:p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                            formData.flavor === f ? 'border-primary bg-primary/5 shadow-sm' : 'border-stone-100 hover:bg-stone-50'
                         }`}>
                            <span className="font-bold text-base md:text-lg text-textDark">{f}</span>
                            <input 
                              type="radio" 
                              name="flavor"
                              checked={formData.flavor === f}
                              onChange={() => handleChange('flavor', f)}
                              className="w-5 h-5 md:w-6 md:h-6 text-primary focus:ring-primary accent-primary"
                            />
                         </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xl md:text-2xl font-bold text-textDark mb-4 md:mb-5">Filling</label>
                    <div className="space-y-3 max-h-[300px] md:max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                      {FILLINGS.map(f => (
                         <label key={f} className={`flex items-center justify-between p-4 md:p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                            formData.filling === f ? 'border-primary bg-primary/5 shadow-sm' : 'border-stone-100 hover:bg-stone-50'
                         }`}>
                            <span className="font-bold text-base md:text-lg text-textDark">{f}</span>
                            <input 
                              type="radio" 
                              name="filling"
                              checked={formData.filling === f}
                              onChange={() => handleChange('filling', f)}
                              className="w-5 h-5 md:w-6 md:h-6 text-primary focus:ring-primary accent-primary"
                            />
                         </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Finish */}
            {currentStep === 3 && (
              <div className="space-y-8 md:space-y-10 animate-fade-in">
                 <div>
                  <label className="block text-xl md:text-2xl font-bold text-textDark mb-4 md:mb-6">Frosting & Finish</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                    {FROSTINGS.map(f => (
                       <label key={f} className={`flex items-center gap-4 p-4 md:p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                          formData.frosting === f ? 'border-primary bg-primary/5 shadow-sm' : 'border-stone-100 hover:bg-stone-50'
                       }`}>
                          <input 
                            type="radio" 
                            name="frosting"
                            checked={formData.frosting === f}
                            onChange={() => handleChange('frosting', f)}
                            className="w-5 h-5 md:w-6 md:h-6 text-primary focus:ring-primary accent-primary"
                          />
                          <span className="font-bold text-base md:text-lg text-textDark">{f}</span>
                       </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xl md:text-2xl font-bold text-textDark mb-4 md:mb-6">Design Details</label>
                  <textarea 
                    rows={5}
                    placeholder="Describe your theme, colors, or specific design requirements..."
                    className="w-full p-4 md:p-6 border border-stone-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:outline-none text-base md:text-lg transition-shadow bg-stone-50"
                    value={formData.decorationNotes}
                    onChange={(e) => handleChange('decorationNotes', e.target.value)}
                  />
                </div>
                
                 <div>
                  <label className="block text-lg md:text-xl font-bold text-textDark mb-4">Reference Image (Optional)</label>
                  <div className="border-3 border-dashed border-stone-200 hover:border-primary/50 bg-stone-50 rounded-3xl p-8 md:p-10 text-center transition-colors cursor-pointer group">
                    <Upload size={32} className="mx-auto text-mutedText group-hover:text-primary mb-3 md:mb-4 group-hover:scale-110 transition-transform md:w-10 md:h-10" />
                    <span className="text-base md:text-lg font-bold text-textDark block mb-2">Click to upload images</span>
                    <p className="text-sm md:text-base text-mutedText">JPG, PNG up to 5MB</p>
                    <input type="file" className="hidden" />
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Delivery */}
            {currentStep === 4 && (
              <div className="space-y-6 md:space-y-8 animate-fade-in">
                <div className="bg-stone-50 p-6 md:p-8 rounded-3xl border border-stone-100">
                  <h3 className="font-bold text-xl md:text-2xl mb-4 md:mb-6 flex items-center gap-3">
                    <Calendar className="text-primary md:w-7 md:h-7" size={24} /> Delivery Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                     <div>
                       <label className="block text-sm md:text-base font-bold text-textDark mb-2 md:mb-3">Preferred Date</label>
                       <input 
                          type="date"
                          className="w-full p-3 md:p-4 border border-stone-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:outline-none text-base md:text-lg bg-white"
                          value={formData.deliveryDate}
                          onChange={(e) => handleChange('deliveryDate', e.target.value)}
                        />
                     </div>
                     <div className="flex items-center text-xs md:text-sm text-orange-700 bg-orange-50 p-4 rounded-2xl border border-orange-100 font-medium">
                        * Custom cakes require minimum 24-48 hours notice. We will confirm the exact slot via WhatsApp.
                     </div>
                  </div>
                </div>

                <div className="bg-stone-50 p-6 md:p-8 rounded-3xl border border-stone-100">
                  <h3 className="font-bold text-xl md:text-2xl mb-4 md:mb-6 flex items-center gap-3">
                    <Gift className="text-primary md:w-7 md:h-7" size={24} /> Contact Info
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    <div>
                      <label className="block text-sm md:text-base font-bold text-textDark mb-2 md:mb-3">Your Name</label>
                      <input 
                        type="text"
                        className="w-full p-3 md:p-4 border border-stone-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:outline-none text-base md:text-lg bg-white"
                        value={formData.contactName}
                        onChange={(e) => handleChange('contactName', e.target.value)}
                        placeholder="e.g. Akash"
                      />
                    </div>
                    <div>
                      <label className="block text-sm md:text-base font-bold text-textDark mb-2 md:mb-3">Phone Number</label>
                      <input 
                        type="tel"
                        className="w-full p-3 md:p-4 border border-stone-200 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:outline-none text-base md:text-lg bg-white"
                        value={formData.contactPhone}
                        onChange={(e) => handleChange('contactPhone', e.target.value)}
                        placeholder="+91..."
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Navigation */}
          <div className="bg-white p-6 md:p-10 flex justify-between items-center border-t border-stone-100 sticky bottom-0 z-20">
            {currentStep > 1 ? (
               <Button variant="ghost" onClick={handleBack} className="text-mutedText hover:text-textDark text-base md:text-lg px-3 md:px-6">
                 <ChevronLeft size={20} className="mr-1 md:mr-2" /> Back
               </Button>
            ) : <div />}
            
            {currentStep < steps.length ? (
              <Button onClick={handleNext} className="shadow-xl shadow-primary/30 py-3 px-6 md:py-4 md:px-10 text-base md:text-lg rounded-2xl">
                Next Step <ChevronRight size={20} className="ml-1 md:ml-2" />
              </Button>
            ) : (
              <Button onClick={sendWhatsApp} size="lg" className="bg-[#25D366] hover:bg-[#128C7E] text-white shadow-xl py-3 px-6 md:py-4 md:px-10 text-base md:text-lg rounded-2xl">
                Send to WhatsApp
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Builder;

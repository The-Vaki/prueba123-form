import React, { useState } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { FormWizard } from './components/FormWizard';
import { NewFormWizard } from './components/NewFormWizard';
import { NuevaPlazaLanding } from './components/NuevaPlazaLanding';
import { NuevaPlazaWizard } from './components/NuevaPlazaWizard';
import { ExistingPlazasList } from './components/ExistingPlazasList';
import { FormToggle } from './components/FormToggle';

function App() {
  const [activeForm, setActiveForm] = useState<'company' | 'new' | 'nueva-plaza' | 'nueva-plaza-form' | 'existing-plazas'>('nueva-plaza');
  const [editingPlazaId, setEditingPlazaId] = useState<string | undefined>(undefined);

  const handleStartNuevaPlaza = () => {
    setEditingPlazaId(undefined); // Clear any existing edit state
    setActiveForm('nueva-plaza-form');
  };

  const handleBackToNuevaPlaza = () => {
    setEditingPlazaId(undefined); // Clear edit state when going back
    setActiveForm('nueva-plaza');
  };

  const handleModifyExisting = () => {
    setActiveForm('existing-plazas');
  };

  const handleEditPlaza = (plazaId: string) => {
    setEditingPlazaId(plazaId);
    setActiveForm('nueva-plaza-form');
  };
  
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {activeForm !== 'nueva-plaza' && activeForm !== 'nueva-plaza-form' && activeForm !== 'existing-plazas' && (
          <FormToggle activeForm={activeForm} onToggle={setActiveForm} />
        )}
        
        {activeForm === 'company' && <FormWizard />}
        {activeForm === 'new' && <NewFormWizard />}
        {activeForm === 'nueva-plaza' && (
          <NuevaPlazaLanding 
            onStartForm={handleStartNuevaPlaza} 
            onModifyExisting={handleModifyExisting}
          />
        )}
        {activeForm === 'nueva-plaza-form' && (
          <NuevaPlazaWizard 
            onBack={handleBackToNuevaPlaza} 
            editPlazaId={editingPlazaId}
          />
        )}
        {activeForm === 'existing-plazas' && (
          <ExistingPlazasList 
            onBack={handleBackToNuevaPlaza}
            onEditPlaza={handleEditPlaza}
          />
        )}
      </div>
    </LanguageProvider>
  );
}

export default App;
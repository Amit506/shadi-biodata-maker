import { createContext, useState, useContext } from 'react';

const defaultSections = [
  {
    id: 'personal',
    title: 'Personal Details',
    included: true,
    fields: [
      { id: 'fullName', label: 'Full Name', value: '', included: true },
      { id: 'dob', label: 'Date of Birth', value: '', included: true },
      { id: 'tob', label: 'Time of Birth', value: '', included: true },
      { id: 'pob', label: 'Place of Birth', value: '', included: true },
      { id: 'height', label: 'Height', value: '', included: true },
      { id: 'bloodGroup', label: 'Blood Group', value: '', included: true },
      { id: 'complexion', label: 'Complexion', value: '', included: true }
    ]
  },
  {
    id: 'religious',
    title: 'Religious Details',
    included: true,
    fields: [
      { id: 'religion', label: 'Religion', value: 'Hindu', included: true },
      { id: 'caste', label: 'Caste', value: '', included: true },
      { id: 'subCaste', label: 'Sub-caste', value: '', included: true },
      { id: 'gotra', label: 'Gotra', value: '', included: true },
      { id: 'rashi', label: 'Rashi', value: '', included: true },
      { id: 'nakshatra', label: 'Nakshatra', value: '', included: true },
      { id: 'manglik', label: 'Manglik', value: 'No', included: true }
    ]
  },
  {
    id: 'professional',
    title: 'Professional Details',
    included: true,
    fields: [
      { id: 'education', label: 'Education', value: '', included: true },
      { id: 'occupation', label: 'Occupation', value: '', included: true },
      { id: 'income', label: 'Income', value: '', included: true },
      { id: 'company', label: 'Company', value: '', included: true }
    ]
  },
  {
    id: 'family',
    title: 'Family Details',
    included: true,
    fields: [
      { id: 'fatherName', label: "Father's Name", value: '', included: true },
      { id: 'fatherOccupation', label: "Father's Occupation", value: '', included: true },
      { id: 'motherName', label: "Mother's Name", value: '', included: true },
      { id: 'motherOccupation', label: "Mother's Occupation", value: '', included: true },
      { id: 'brothers', label: 'Brothers', value: '', included: true },
      { id: 'sisters', label: 'Sisters', value: '', included: true }
    ]
  },
  {
    id: 'contact',
    title: 'Contact Details',
    included: true,
    fields: [
      { id: 'phone', label: 'Phone', value: '', included: true },
      { id: 'email', label: 'Email', value: '', included: true },
      { id: 'address', label: 'Address', value: '', included: true }
    ]
  }
];

const BiodataContext = createContext();

export function BiodataProvider({ children }) {
  const [sections, setSections] = useState(defaultSections);
  const [selectedTheme, setSelectedTheme] = useState('royal-red');
  const [selectedBorder, setSelectedBorder] = useState('border-double');
  const [selectedGodImage, setSelectedGodImage] = useState('ganesha-icon');
  const [selectedBackground, setSelectedBackground] = useState('bg-none');
  const [selectedFontTheme, setSelectedFontTheme] = useState('font-elegant');
  
  // Custom Uploads
  const [customGodImage, setCustomGodImage] = useState(null);
  const [customBackground, setCustomBackground] = useState(null);
  
  // Header Customizations
  const [headerConfig, setHeaderConfig] = useState({
    religiousPhrase: '|| Shree Ganeshay Namah ||',
    title: '',
    profilePhoto: null
  });

  const updateHeader = (field, value) => {
    setHeaderConfig(prev => ({ ...prev, [field]: value }));
  };

  const updateFieldValue = (sectionId, fieldId, newValue) => {
    setSections(prev => prev.map(sec => {
      if (sec.id === sectionId) {
        return {
          ...sec,
          fields: sec.fields.map(f => f.id === fieldId ? { ...f, value: newValue } : f)
        };
      }
      return sec;
    }));
  };

  const updateFieldLabel = (sectionId, fieldId, newLabel) => {
    setSections(prev => prev.map(sec => {
      if (sec.id === sectionId) {
        return {
          ...sec,
          fields: sec.fields.map(f => f.id === fieldId ? { ...f, label: newLabel } : f)
        };
      }
      return sec;
    }));
  };

  const toggleFieldInclusion = (sectionId, fieldId) => {
    setSections(prev => prev.map(sec => {
      if (sec.id === sectionId) {
        return {
          ...sec,
          fields: sec.fields.map(f => f.id === fieldId ? { ...f, included: !f.included } : f)
        };
      }
      return sec;
    }));
  };

  const toggleSectionInclusion = (sectionId) => {
    setSections(prev => prev.map(sec => 
      sec.id === sectionId ? { ...sec, included: !sec.included } : sec
    ));
  };

  const updateSectionTitle = (sectionId, newTitle) => {
    setSections(prev => prev.map(sec => 
      sec.id === sectionId ? { ...sec, title: newTitle } : sec
    ));
  };

  const addFieldToSection = (sectionId) => {
    const newField = { id: `custom-${Date.now()}`, label: 'Custom Field', value: '', included: true, isCustom: true };
    setSections(prev => prev.map(sec => {
      if (sec.id === sectionId) {
        return { ...sec, fields: [...sec.fields, newField] };
      }
      return sec;
    }));
  };

  const removeField = (sectionId, fieldId) => {
    setSections(prev => prev.map(sec => {
      if (sec.id === sectionId) {
        return { ...sec, fields: sec.fields.filter(f => f.id !== fieldId) };
      }
      return sec;
    }));
  };

  const addNewSection = () => {
    const newSection = {
      id: `section-${Date.now()}`,
      title: 'New Section',
      included: true,
      isCustom: true,
      fields: [
        { id: `custom-${Date.now()}`, label: 'Custom Field', value: '', included: true, isCustom: true }
      ]
    };
    setSections(prev => [...prev, newSection]);
  };

  const removeSection = (sectionId) => {
    setSections(prev => prev.filter(sec => sec.id !== sectionId));
  };

  return (
    <BiodataContext.Provider value={{ 
      sections,
      updateFieldValue, updateFieldLabel,
      toggleFieldInclusion, toggleSectionInclusion,
      updateSectionTitle, addFieldToSection,
      removeField, addNewSection, removeSection,
      selectedTheme, setSelectedTheme,
      selectedBorder, setSelectedBorder,
      selectedGodImage, setSelectedGodImage,
      selectedBackground, setSelectedBackground,
      selectedFontTheme, setSelectedFontTheme,
      customGodImage, setCustomGodImage,
      customBackground, setCustomBackground,
      headerConfig, updateHeader
    }}>
      {children}
    </BiodataContext.Provider>
  );
}

export function useBiodata() {
  return useContext(BiodataContext);
}

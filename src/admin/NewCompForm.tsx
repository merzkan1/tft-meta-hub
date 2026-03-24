import React from 'react';
import { useAdmin, type Comp } from './AdminContext';
import CompBuilder from './CompBuilder';

const NewCompForm: React.FC = () => {
    const { addComp } = useAdmin();

    const handleSave = (comp: Omit<Comp, 'id'> & { id?: string }) => {
        const id = `admin_${Date.now()}`;
        addComp({ ...comp, id } as Comp);
    };

    return <CompBuilder onSave={handleSave} mode="new" />;
};

export default NewCompForm;

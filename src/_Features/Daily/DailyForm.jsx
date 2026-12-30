import React, {useState} from 'react';

function DailyForm({saveFunc}) {
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        score: '',
        goodThing: ''
    });
    const handleChange = (name,val) => {
        let newForm = {...formData};
        newForm[name] = val;
        setFormData(newForm);
    }

    return (
        <>
            <label>תאריך:</label>
            <input type="date" value={formData.date} onChange={(e) => handleChange('date',e.target.value)} />
            <br/>
            <label>ציון:</label>
            <input type="number" value={formData.score} onChange={(e) => handleChange('score',e.target.value)} />
            <br/>
            <label>דבר טוב:</label>
            <input type="text" value={formData.goodThing} onChange={(e) => handleChange('goodThing',e.target.value)} />
            <br/>
            <button onClick={() => saveFunc(formData)}>הוסף</button>
        </>
    );
}

export default DailyForm;
import React,{useState} from 'react';
import DailyForm from "./DailyForm.jsx";
import DailyList from "./DailyList.jsx";

function DailyPage(props) {
    const [dailyList, setDailyList] = useState([
        {date: '2023-01-01', score: 8, goodThing: 'היום הלכתי לטיול עם חברתי'},
        {date: '2023-01-02', score: 7, goodThing: 'היום הלכתי לטיול לבד'},
        {date: '2023-01-03', score: 9, goodThing: 'היום הלכתי לטיול עם משפחה'},
        {date: '2023-01-04', score: 10, goodThing: 'היום הלכתי לטיול עם חברתי ומשפחה'},
    ]);
    const [showForm, setShowForm] = useState(false);
    const showAddForm = () => {
        setShowForm(true);
    }
    const hideForm = () => {
        setShowForm(false);
    }
    const addDaily = (newDaily) => {
        setDailyList([...dailyList, newDaily]);
        hideForm();
    }
    return (
        <>
            {!showForm && <button onClick={showAddForm}>Add</button>}
            {showForm && <DailyForm saveFunc={addDaily}/>}
            <DailyList dailyList={dailyList} />
        </>
    );
}

export default DailyPage;
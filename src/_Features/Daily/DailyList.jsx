import React,{useState} from 'react';

function DailyList(props) {
    const [dailyList, setDailyList] = useState([
        {date: '2023-01-01', score: 8, goodThing: 'היום הלכתי לטיול עם חברתי'},
        {date: '2023-01-02', score: 7, goodThing: 'היום הלכתי לטיול לבד'},
        {date: '2023-01-03', score: 9, goodThing: 'היום הלכתי לטיול עם משפחה'},
        {date: '2023-01-04', score: 10, goodThing: 'היום הלכתי לטיול עם חברתי ומשפחה'},
    ]);
    return (
        <table>
            <thead>
            <tr>
                <th>תאריך</th>
                <th>ציון יומי</th>
                <th>דבר טוב</th>
            </tr>
            </thead>
            <tbody>
            {dailyList.map((daily, index) => (
                <tr key={index}>
                    <td>{daily.date}</td>
                    <td>{daily.score}</td>
                    <td>{daily.goodThing}</td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}

export default DailyList;
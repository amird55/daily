import React from 'react';

function DailyList({dailyList}) {
    console.log(dailyList);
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
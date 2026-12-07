import {useState} from "react";

const StatisticsLine = (props) => {
    const winter = { 
        name: "Winter",
        vote: props.winVote
    }
    const spring = {
        name: "Spring",
        vote: props.sprVote
    }
    const summer = {
        name: "Summer",
        vote: props.sumVote}
    const fall = {
        name: "Fall",
        vote: props.falVote}
    let total = winter.vote + spring.vote + summer.vote + fall.vote;
    let favSeason = "No Votes yet";
    let temp = 0;
    if (spring.vote>0 || winter.vote > 0 || summer.vote > 0 || fall.vote > 0){
        if (spring.vote > temp) {
            favSeason = spring.name;
            temp = spring.vote;
        } 
        if (summer.vote > temp) {
            favSeason = summer.name;
            temp = summer.vote;
        } 
        if (fall.vote > temp) {
            favSeason = fall.name;
            temp = fall.vote;
        } 
        if (winter.vote > temp) {
            favSeason = winter.name;
            temp = winter.vote;
        } 
    }

    let winterPercent = ""
    let springPercent = "";
    let summerPercent = "";
    let fallPercent = "";

    let percentSym = "";
    if (winter.vote > 0) {
        winterPercent = Math.round((winter.vote/total)*100);
    }
    if (spring.vote > 0) {
        springPercent = Math.round((spring.vote/total)*100);
    }
    if (summer.vote > 0) {
        summerPercent = Math.round((summer.vote/total)*100);
    }
    if (fall.vote > 0) {
        fallPercent = Math.round((fall.vote/total)*100);
    }
    return (
        <div className = "statistics">
            <div>
                <h2>Statistics</h2>
                <p>Winter Votes: {winter.vote} ({winterPercent}%)</p>
                <p>Spring Votes: {spring.vote} ({springPercent}%)</p>
                <p>Summer Votes: {summer.vote} ({summerPercent}%)</p>
                <p>Fall Votes: {fall.vote} ({fallPercent}%)</p>
                <p>Total votes: {total}</p>
                <p>The most voted for Season is: {favSeason}</p>
            </div>
    </div>
    )
}

export default StatisticsLine;
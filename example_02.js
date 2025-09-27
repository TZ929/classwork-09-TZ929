function task(id){
    console.log(`Task ${id}`);
}

function longTask(id){
    console.log(`Task ${id} started!`);
    setTimeout(
        () => {
            console.log(`Task ${id} completed!`);
        }, 5000
    );
}

task(1);
longTask(2);
task(3);
task(4);
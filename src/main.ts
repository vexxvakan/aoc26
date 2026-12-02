import { dayOne } from "./01"

const DONE_DAYS = [
    dayOne
]

function main(){
    DONE_DAYS.forEach(func => {
        func()
    })
}

main()
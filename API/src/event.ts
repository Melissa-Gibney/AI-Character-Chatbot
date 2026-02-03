var subscribers = new Map<string, Function[]>();

export function subscribe(listenerName: string, eventType: string, fn: Function) {
    console.log(listenerName + " subscribed to " + eventType + " event");
    let functions: Function[] = [];
    if (subscribers.has(eventType)) {
        console.log(eventType + " was in subscribers")
        subscribers.get(eventType)?.forEach((curFun) => {
            functions.push(curFun);
        })
    }
    functions.push(fn);
    subscribers.set(eventType, functions);

    console.log(subscribers);
}

export function postEvent(eventType: string, data: Object) {
    if (!subscribers.has(eventType)) {
        console.log("Event has no subscribers and will not be posted");
        return;
    }
    subscribers.get(eventType)?.forEach(fn => {
        fn(data);
    })
}

export function printSubscribers() {
    subscribers.forEach((nameAndFunction, eventType) => {
        console.log("Event Type: " + eventType)
        console.log("     Functions:")
        nameAndFunction.forEach((func) => {
            console.log("          " + func.name)
        })
    })
}
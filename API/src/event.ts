var subscribers = new Map<string, Array<SubscriberAction>>();

class SubscriberAction {
    subscriber: string;
    fn: Function;

    constructor(subscriber: string, fn: Function) {
        this.subscriber = subscriber;
        this.fn = fn;
    }
}

export function subscribe(listenerName: string, eventType: string, fn: Function) {
    // console.log(listenerName + " subscribed to " + eventType + " event");
    let actions: SubscriberAction[] = [];
    if (subscribers.has(eventType)) {
        // console.log(eventType + " was in subscribers")
        subscribers.get(eventType)?.forEach((action) => {
            actions.push(action);
        })
    }
    actions.push(new SubscriberAction(listenerName, fn));
    subscribers.set(eventType, actions);

    // console.log(subscribers);
}

export function postEvent(eventType: string, data: Object) {
    if (!subscribers.has(eventType)) {
        console.log("Event has no subscribers and will not be posted");
        return;
    }
    subscribers.get(eventType)?.forEach(subscriberAction => {
        subscriberAction.fn(data);
    })
}

export function printSubscribers() {
    subscribers.forEach((nameAndFunction, eventType) => {
        console.log("Event: " + eventType)
        nameAndFunction.forEach((subscriberAction) => {
            console.log("     " + subscriberAction.fn.name.padEnd(10, ' ') + " — " + subscriberAction.subscriber)
        })
    })
}
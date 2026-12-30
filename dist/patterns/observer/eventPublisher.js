class EventPublisher {
    observers = [];
    subscribe(observer) {
        const exist = this.observers.includes(observer);
        if (exist) {
            return;
        }
        this.observers.push(observer);
    }
    unsubscribe(observer) {
        this.observers = this.observers.filter((sub) => sub !== observer);
    }
    async publish(event) {
        const results = await Promise.allSettled(this.observers.map((observer) => observer.update(event)));
        results.forEach((result) => {
            if (result.status === "rejected") {
                console.error("Event subscriber failed:", result.reason);
            }
        });
    }
}
export default EventPublisher;
//# sourceMappingURL=eventPublisher.js.map
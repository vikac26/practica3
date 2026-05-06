const { createApp } = Vue;

createApp({
  data() {
    return {
      kmPerHour: "",
      meterPerSecond: ""
    };
  },

  methods: {
    setKmValue(event) {
      const value = event.target.value;
      this.kmPerHour = value;

      if (value === "") {
        this.meterPerSecond = "";
        return;
      }

      this.meterPerSecond = this.roundSpeed(Number(value) / 3.6);
    },

    setMsValue(event) {
      const value = event.target.value;
      this.meterPerSecond = value;

      if (value === "") {
        this.kmPerHour = "";
        return;
      }

      this.kmPerHour = this.roundSpeed(Number(value) * 3.6);
    },

    roundSpeed(number) {
      return Math.round(number * 100) / 100;
    }
  }
}).mount("#speedApp");
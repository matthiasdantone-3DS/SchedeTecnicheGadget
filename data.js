// Dati delle schede tecniche dei gadget, spiegati in parole semplici.
window.GADGET_DATA = {
  categories: [
    { id: "all", name: "Tutti" },
    { id: "conn", name: "Connessioni" },
    { id: "micro", name: "Microcontrollori" },
    { id: "sensori", name: "Sensori" },
    { id: "audio", name: "Audio/Video" }
  ],
  gadgets: [
    {
      id: "usb",
      name: "Porta USB",
      category: "conn",
      short: "Collega dispositivi e ricarica",
      description: "USB (Universal Serial Bus) è la porta standard per collegare tastiere, mouse, penne USB, telefoni e per ricaricare dispositivi. Esistono più tipi di connettore.",
      ports: ["USB-A (rettangolare, il più vecchio)", "USB-B (quadrato, per stampanti)", "USB-C (ovale, reversibile, moderno)", "Micro-USB (piccolo, vecchi telefoni)", "Mini-USB"],
      protocols: ["USB 1.1 (12 Mbps)", "USB 2.0 (480 Mbps)", "USB 3.0/3.1 (5 Gbps)", "USB 3.2 (10-20 Gbps)", "USB4 (40 Gbps)", "Thunderbolt 3/4 (via USB-C)"],
      pins: [
        { pin: "VCC (rosso)", meaning: "Alimentazione +5V" },
        { pin: "D- (bianco)", meaning: "Dati negativi (differenziale)" },
        { pin: "D+ (verde)", meaning: "Dati positivi (differenziale)" },
        { pin: "GND (nero)", meaning: "Massa (0V)" }
      ],
      terms: ["USB", "Mbps", "Gbps", "VCC", "GND", "D+", "D-"]
    },
    {
      id: "hdmi",
      name: "Porta HDMI",
      category: "audio",
      short: "Video e audio digitale",
      description: "HDMI (High-Definition Multimedia Interface) trasmette video e audio digitale da PC/console a TV/monitor.",
      ports: ["HDMI tipo A (standard)", "HDMI tipo C (mini)", "HDMI tipo D (micro)"],
      protocols: ["HDMI 1.4 (4K@30Hz)", "HDMI 2.0 (4K@60Hz)", "HDMI 2.1 (8K@60Hz, 4K@120Hz)"],
      pins: [
        { pin: "TMDS Data", meaning: "Canali video digitali (3 coppie)" },
        { pin: "TMDS Clock", meaning: "Sincronismo del segnale" },
        { pin: "CEC", meaning: "Controllo dispositivi con un solo telecomando" },
        { pin: "DDC/EDID", meaning: "Scambio info tra TV e sorgente" },
        { pin: "HPD", meaning: "Hot Plug Detect: rileva il collegamento" },
        { pin: "+5V", meaning: "Alimentazione per il canale DDC" }
      ],
      terms: ["HDMI", "TMDS", "CEC", "EDID", "HPD", "Hz"]
    },
    {
      id: "ethernet",
      name: "Porta Ethernet (RJ45)",
      category: "conn",
      short: "Rete cablata",
      description: "Ethernet è la connessione di rete via cavo: stabile e veloce, usata per Internet e reti locali.",
      ports: ["RJ45 (8P8C)"],
      protocols: ["10BASE-T (10 Mbps)", "100BASE-TX (Fast Ethernet)", "1000BASE-T (Gigabit)", "2.5G/5G/10G Ethernet"],
      pins: [
        { pin: "Pin 1-2", meaning: "Coppia TX (trasmissione) in 10/100" },
        { pin: "Pin 3-6", meaning: "Coppia RX (ricezione) in 10/100" },
        { pin: "Pin 4-5, 7-8", meaning: "Usati in Gigabit (tutte 4 coppie)" },
        { pin: "PoE", meaning: "Power over Ethernet: alimentazione via cavo di rete" }
      ],
      terms: ["Ethernet", "RJ45", "Mbps", "Gbps", "PoE", "TX", "RX"]
    },
    {
      id: "wifi",
      name: "Wi-Fi",
      category: "conn",
      short: "Rete senza fili",
      description: "Wi-Fi permette di collegarsi a Internet o alla rete locale senza cavi, usando onde radio.",
      ports: ["Antenna interna/esterna"],
      protocols: ["802.11b (11 Mbps)", "802.11g (54 Mbps)", "802.11n (Wi-Fi 4)", "802.11ac (Wi-Fi 5)", "802.11ax (Wi-Fi 6/6E)", "802.11be (Wi-Fi 7)"],
      pins: [],
      terms: ["Wi-Fi", "802.11", "SSID", "GHz", "Mbps", "WPA", "WPA2", "WPA3"]
    },
    {
      id: "bluetooth",
      name: "Bluetooth",
      category: "conn",
      short: "Connessione wireless a corto raggio",
      description: "Bluetooth collega cuffie, speaker, tastiere e altri dispositivi a corto raggio senza cavi.",
      ports: ["Antenna"],
      protocols: ["Bluetooth Classic (audio)", "Bluetooth Low Energy (BLE, sensori)"],
      pins: [],
      terms: ["Bluetooth", "BLE", "Pairing", "RSSI", "dBm"]
    },
    {
      id: "arduino",
      name: "Arduino Uno (ATmega328P)",
      category: "micro",
      short: "Microcontrollore per esperimenti",
      description: "Arduino è una scheda programmabile: legge sensori e comanda motori/LED tramite pin digitali e analogici.",
      ports: ["USB-B (programmazione)", "Jack alimentazione 7-12V", "Pin header"],
      protocols: ["UART", "SPI", "I2C", "PWM"],
      pins: [
        { pin: "D0-D13", meaning: "Pin digitali (0/1 logici). D0/D1 sono TX/RX della seriale." },
        { pin: "A0-A5", meaning: "Pin analogici (lettura 0-5V, ADC 10 bit)" },
        { pin: "5V", meaning: "Uscita 5 volt" },
        { pin: "3.3V", meaning: "Uscita 3.3 volt" },
        { pin: "GND", meaning: "Massa" },
        { pin: "VIN", meaning: "Ingresso alimentazione esterna" },
        { pin: "AREF", meaning: "Riferimento per l'ADC analogico" },
        { pin: "RESET", meaning: "Riavvia la scheda" }
      ],
      terms: ["Arduino", "ATmega328P", "UART", "SPI", "I2C", "PWM", "ADC", "GPIO", "VCC", "GND"]
    },
    {
      id: "raspberry",
      name: "Raspberry Pi (GPIO)",
      category: "micro",
      short: "Mini computer con pin GPIO",
      description: "Raspberry Pi è un piccolo computer. I pin GPIO permettono di collegare LED, sensori e motori.",
      ports: ["USB-C (alimentazione)", "Micro-HDMI", "Ethernet", "Jack audio", "GPIO 40 pin"],
      protocols: ["UART", "SPI", "I2C", "PWM", "I2S"],
      pins: [
        { pin: "3.3V (pin 1,17)", meaning: "Uscita 3.3 volt" },
        { pin: "5V (pin 2,4)", meaning: "Uscita 5 volt" },
        { pin: "GND (pin 6,9,14,20,25,30,34,39)", meaning: "Massa" },
        { pin: "GPIO (BCM)", meaning: "Pin programmabili input/output" },
        { pin: "SDA/SCL", meaning: "Linee I2C (dati/clock)" },
        { pin: "MOSI/MISO/SCLK", meaning: "Linee SPI" },
        { pin: "TXD/RXD", meaning: "Seriale UART" }
      ],
      terms: ["Raspberry Pi", "GPIO", "BCM", "I2C", "SPI", "UART", "PWM", "I2S"]
    },
    {
      id: "dht11",
      name: "Sensore DHT11",
      category: "sensori",
      short: "Temperatura e umidità",
      description: "DHT11 misura temperatura (0-50°C) e umidità (20-80%) dell'aria. Comunica con un solo filo dati.",
      ports: ["3 pin o 4 pin (con modulo)"],
      protocols: ["Protocollo proprietario a filo singolo"],
      pins: [
        { pin: "VCC", meaning: "Alimentazione 3.3-5V" },
        { pin: "DATA", meaning: "Dati (un filo)" },
        { pin: "GND", meaning: "Massa" },
        { pin: "NC", meaning: "Non collegato (solo versione 4 pin)" }
      ],
      terms: ["DHT11", "ADC", "VCC", "GND", "NC"]
    },
    {
      id: "hc-sr04",
      name: "Sensore HC-SR04",
      category: "sensori",
      short: "Distanza a ultrasuoni",
      description: "HC-SR04 misura distanze (2-400 cm) inviando onde ultrasoniche e misurando il tempo di ritorno.",
      ports: ["4 pin"],
      protocols: ["Trigger/Echo digitale"],
      pins: [
        { pin: "VCC", meaning: "Alimentazione 5V" },
        { pin: "Trig", meaning: "Invia l'impulso ultrasonico" },
        { pin: "Echo", meaning: "Riceve il segnale di ritorno" },
        { pin: "GND", meaning: "Massa" }
      ],
      terms: ["HC-SR04", "Trig", "Echo", "VCC", "GND", "cm"]
    },
    {
      id: "led",
      name: "LED",
      category: "sensori",
      short: "Diodo che emette luce",
      description: "LED (Light Emitting Diode) emette luce quando attraversato da corrente nel verso giusto. Ha anodo (+) e catodo (-).",
      ports: ["2 terminali (anodo, catodo)"],
      protocols: ["Corrente continua"],
      pins: [
        { pin: "Anodo (+)", meaning: "Piedino più lungo, collega al positivo (con resistenza)" },
        { pin: "Catodo (-)", meaning: "Piedino più corto, collega alla massa" }
      ],
      terms: ["LED", "Anodo", "Catodo", "Resistenza", "mA", "Vf"]
    },
    {
      id: "jack35",
      name: "Jack audio 3.5 mm",
      category: "audio",
      short: "Cuffie e microfono",
      description: "Jack 3.5 mm trasmette segnale audio analogico per cuffie e microfoni.",
      ports: ["TRS (stereo)", "TRRS (con microfono)"],
      protocols: ["Segnale analogico"],
      pins: [
        { pin: "Tip", meaning: "Canale sinistro" },
        { pin: "Ring", meaning: "Canale destro" },
        { pin: "Sleeve", meaning: "Massa" },
        { pin: "Secondo Ring (TRRS)", meaning: "Microfono" }
      ],
      terms: ["TRS", "TRRS", "Jack", "Analogico"]
    }
  ],
  glossary: [
    { term: "ADC", meaning: "Analog-to-Digital Converter: converte un segnale analogico (es. tensione) in un numero digitale." },
    { term: "Anodo", meaning: "Terminale positivo di un diodo/LED." },
    { term: "BLE", meaning: "Bluetooth Low Energy: versione Bluetooth a basso consumo per sensori." },
    { term: "BCM", meaning: "Broadcom: numerazione dei pin GPIO del Raspberry Pi secondo il chip." },
    { term: "Catodo", meaning: "Terminale negativo di un diodo/LED." },
    { term: "CEC", meaning: "Consumer Electronics Control: controlla più dispositivi HDMI con un solo telecomando." },
    { term: "dBm", meaning: "Unità di potenza del segnale radio (più alto = segnale migliore)." },
    { term: "D+", meaning: "Linea dati positiva USB (coppia differenziale)." },
    { term: "D-", meaning: "Linea dati negativa USB (coppia differenziale)." },
    { term: "Echo", meaning: "Pin che riceve il segnale di ritorno negli ultrasuoni." },
    { term: "EDID", meaning: "Extended Display Identification Data: info che la TV invia alla sorgente." },
    { term: "Ethernet", meaning: "Standard di rete cablata." },
    { term: "Gbps", meaning: "Gigabit al secondo: miliardi di bit al secondo." },
    { term: "GHz", meaning: "Gigahertz: miliardi di cicli al secondo (frequenza radio)." },
    { term: "GND", meaning: "Ground/massa: riferimento 0 volt." },
    { term: "GPIO", meaning: "General Purpose Input/Output: pin programmabili." },
    { term: "HDMI", meaning: "High-Definition Multimedia Interface: video+audio digitale." },
    { term: "HPD", meaning: "Hot Plug Detect: rileva il collegamento del cavo." },
    { term: "Hz", meaning: "Hertz: cicli al secondo (frequenza di aggiornamento schermo)." },
    { term: "I2C", meaning: "Inter-Integrated Circuit: bus a 2 fili (SDA dati, SCL clock) per sensori." },
    { term: "I2S", meaning: "Inter-IC Sound: bus per audio digitale." },
    { term: "Jack", meaning: "Connettore audio circolare." },
    { term: "mA", meaning: "Milliampere: unità di corrente elettrica." },
    { term: "Mbps", meaning: "Megabit al secondo: milioni di bit al secondo." },
    { term: "MISO", meaning: "Master In Slave Out: linea SPI dati dal dispositivo al master." },
    { term: "MOSI", meaning: "Master Out Slave In: linea SPI dati dal master al dispositivo." },
    { term: "NC", meaning: "Not Connected: pin non collegato." },
    { term: "Pairing", meaning: "Associazione tra due dispositivi Bluetooth." },
    { term: "PoE", meaning: "Power over Ethernet: alimentazione tramite cavo di rete." },
    { term: "PWM", meaning: "Pulse Width Modulation: segnale on/off rapido per controllare luminosità/motori." },
    { term: "RJ45", meaning: "Connettore standard per cavo di rete." },
    { term: "RSSI", meaning: "Received Signal Strength Indicator: intensità del segnale radio." },
    { term: "RX", meaning: "Receive: ricezione dati." },
    { term: "SCL", meaning: "Serial Clock: linea di clock del bus I2C." },
    { term: "SDA", meaning: "Serial Data: linea dati del bus I2C." },
    { term: "SCLK", meaning: "Serial Clock: clock del bus SPI." },
    { term: "SSID", meaning: "Service Set Identifier: nome della rete Wi-Fi." },
    { term: "TMDS", meaning: "Transition Minimized Differential Signaling: codifica del segnale HDMI." },
    { term: "Trig", meaning: "Pin che invia l'impulso ultrasonico." },
    { term: "TRS", meaning: "Tip-Ring-Sleeve: jack stereo (sinistro, destro, massa)." },
    { term: "TRRS", meaning: "Tip-Ring-Ring-Sleeve: jack con microfono." },
    { term: "TX", meaning: "Transmit: trasmissione dati." },
    { term: "UART", meaning: "Universal Asynchronous Receiver/Transmitter: seriale asincrona (TX/RX)." },
    { term: "USB", meaning: "Universal Serial Bus: bus seriale universale." },
    { term: "VCC", meaning: "Tensione di alimentazione positiva (es. 5V o 3.3V)." },
    { term: "Vf", meaning: "Forward Voltage: tensione di accensione del LED." },
    { term: "WPA/WPA2/WPA3", meaning: "Standard di sicurezza per reti Wi-Fi." }
  ]
};
'use strict';

const express = require('express');
const cors = require('cors'); 
const app = express();

app.use(cors());


app.use(express.static('.'));

let categories = ['funnyJoke', 'lameJoke'];

let funnyJoke = [
  {
    'joke': 'Dlaczego komputer poszedł do lekarza?',
    'response': 'Bo złapał wirusa!'
  },
  {
    'joke': 'Dlaczego komputer nie może być głodny?',
    'response': 'Bo ma pełen dysk!'
  },
  {
    'joke': 'Co mówi jeden bit do drugiego?',
    'response': '„Trzymaj się, zaraz się przestawiamy!”'
  }
];

let lameJoke = [
  {
    'joke': 'Dlaczego programiści preferują noc?',
    'response': 'Bo w nocy jest mniej bugów do łapania!'
  },
  {
    'joke': 'Jak nazywa się bardzo szybki programista?',
    'response': 'Błyskawiczny kompilator!'
  }
];

const jokesMap = {
  'funnyJoke': funnyJoke,
  'lameJoke': lameJoke
};

app.get('/jokebook/categories', (req, res) => {
  res.json(categories);
});

app.get('/jokebook/joke/:category', (req, res) => {
  const category = req.params.category;
  const selectedJokes = jokesMap[category];

  if (selectedJokes) {
    const randomIndex = Math.floor(Math.random() * selectedJokes.length);
    const randomJoke = selectedJokes[randomIndex];
    res.json(randomJoke);
  } else {
    res.json({ 'error': `no jokes for category ${category}` });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

const arrayOfQuotes = [
        {'author': 'Jane Austen', 
     'quote': 'The person, be it gentleman or lady, who has not pleasure in a good novel, must be intolerably stupid.'
    },
    {'author': 'Groucho Marx', 
     'quote': 'Outside of a dog, a book is mans best friend. Inside of a dog its too dark to read.'
    },
    {'author': 'Frank Sinatra', 
     'quote': 'The best revenge is massive success.'
    },
    {'author': 'Steve Martin', 
     'quote': 'A day without sunshine is like, you know, night.'
    },
    {'author': ' Douglas Adams', 
     'quote': 'I love deadlines. I love the whooshing noise they make as they go by.'
    },
    {'author': 'Garrison Keillor', 
     'quote': 'Anyone who thinks sitting in church can make you a Christian must also think that sitting in a garage can make you a car.'
    },
     {'author': 'Robert A. Heinlein', 
     'quote': 'Women and cats will do as they please, and men and dogs should relax and get used to the idea.'
    },
     {'author': 'Woody Allen', 
     'quote': 'Im not afraid of death I just doit want to be there when it happens.'
    },
     {'author': 'Paul Terry', 
     'quote': 'Whenever I feel the need to exercise, I lie down until it goes away.'
    },
];

function generateQuote(){
    const random = Number.parseInt(Math.random()*arrayOfQuotes.length + 1);
    document.querySelector('#quoteOutput').textContent = `"${arrayOfQuotes[random].quote}"`;
    document.querySelector('#authorOutput').textContent = `"${arrayOfQuotes[random].author}"`;
    
}
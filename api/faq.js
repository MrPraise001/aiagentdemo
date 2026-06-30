module.exports = (req, res) => {
  const faqData = [
    {
      id: 1,
      question: "What destinations does Mighty Tree Properties operate in?",
      answer:
        "Mighty Tree Properties operates in Asheville (NC), Sedona (AZ), Smoky Mountains (TN), Branson (MO), Savannah (GA), Oceanside (CA), and New York City. Each destination offers unique experiences from mountain retreats to beach getaways."
    },
    {
      id: 2,
      question: "How do I book a property?",
      answer:
        "You can browse and book directly on mightytreeproperties.com. You can search by destination, dates, number of guests, and filter by amenities like private pools or pet-friendly homes. We always encourage direct booking for the best experience."
    },
    {
      id: 3,
      question: "What amenities do Mighty Tree homes typically have?",
      answer:
        "Many of our homes feature heated outdoor pools, hot tubs, saunas, game rooms, home theaters, fire pits, fully equipped kitchens, and beautiful views. Specific amenities vary by property - I can check the exact details for any home you're interested in."
    },
    {
      id: 4,
      question: "What is the check-in and check-out process?",
      answer:
        "Most of our homes offer self check-in and check-out. You'll receive check-in instructions, directions, and door/gate codes before your arrival. For specific check-in/out times, I'd need to confirm with the team based on the property."
    },
    {
      id: 5,
      question: "Are Mighty Tree homes pet-friendly?",
      answer:
        "Some of our homes are pet-friendly, but this varies by property. If you let me know which home you're interested in, I can check the pet policy and any associated fees for you."
    },
    {
      id: 6,
      question: "What makes Mighty Tree Properties different?",
      answer:
        "We offer beautiful homes in ideal locations, spotless professional cleaning, personalized fast guest care, support before/during/after your stay, and homes built for groups with amenities like heated pools, hot tubs, game rooms, and more."
    },
    {
      id: 7,
      question: "Can I cancel my booking?",
      answer:
        "Cancellation policies vary by platform and specific property. I'd be happy to check the specific cancellation policy for any home you're considering. Would you like me to confirm that for you?"
    },
    {
      id: 8,
      question: "What if I have an issue during my stay?",
      answer:
        "Our dedicated Guest Communications team is here to help during your stay. For urgent issues like lockouts, no AC/heat, or safety concerns, we escalate immediately. For other questions, we're responsive and ready to assist."
    }
  ];

  res.setHeader('Content-Type', 'application/json');
  res.status(200).json(faqData);
};

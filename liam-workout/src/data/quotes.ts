// Quotes from the great men of history — conquerors, victors, philosophers, warriors.
// Tagged loosely by intensity so each day can match the session's spirit.
// `i` = intensity tier: 'force' (heavy/strength), 'grit' (endurance/back), 'steel' (legs/foundation),
// 'fire' (cardio/chaos), 'craft' (hypertrophy/refinement), 'wisdom' (recovery/patience).

export interface Quote {
  text: string;
  by: string;
  tags: readonly ('force' | 'grit' | 'steel' | 'fire' | 'craft' | 'wisdom')[];
}

export const quotes: Quote[] = [
  // ─── Alexander the Great ───
  { text: 'There is nothing impossible to him who will try.', by: 'Alexander the Great', tags: ['force', 'grit', 'fire'] },
  { text: 'I am not afraid of an army of lions led by a sheep; I am afraid of an army of sheep led by a lion.', by: 'Alexander the Great', tags: ['force', 'steel'] },
  { text: 'Upon the conduct of each depends the fate of all.', by: 'Alexander the Great', tags: ['grit', 'steel'] },
  { text: 'Through every generation of the human race there has been a constant war — a war with fear. Those who have the courage to conquer it are made free.', by: 'Alexander the Great', tags: ['force', 'grit'] },
  { text: 'A tomb now suffices him for whom the world was not enough.', by: 'Alexander the Great', tags: ['wisdom'] },
  { text: 'Glory crowns the hero.', by: 'Alexander the Great', tags: ['force', 'fire'] },

  // ─── Napoleon Bonaparte ───
  { text: 'Impossible is a word to be found only in the dictionary of fools.', by: 'Napoleon Bonaparte', tags: ['force', 'fire'] },
  { text: 'Victory belongs to the most persevering.', by: 'Napoleon Bonaparte', tags: ['grit', 'steel'] },
  { text: 'Courage is not having the strength to go on — it is going on when you don\u2019t have strength.', by: 'Napoleon Bonaparte', tags: ['grit', 'force'] },
  { text: 'The truest wisdom is a resolute determination.', by: 'Napoleon Bonaparte', tags: ['steel', 'wisdom'] },
  { text: 'A leader is a dealer in hope.', by: 'Napoleon Bonaparte', tags: ['wisdom'] },
  { text: 'There are only two forces in the world: the sword and the spirit. In the long run the sword will always be conquered by the spirit.', by: 'Napoleon Bonaparte', tags: ['wisdom', 'force'] },
  { text: 'Never interrupt your enemy when he is making a mistake.', by: 'Napoleon Bonaparte', tags: ['craft', 'wisdom'] },
  { text: 'Take time to deliberate, but when the time for action comes, stop thinking and go in.', by: 'Napoleon Bonaparte', tags: ['force', 'fire'] },
  { text: 'He who fears being conquered is sure of defeat.', by: 'Napoleon Bonaparte', tags: ['force', 'grit'] },
  { text: 'Glory is fleeting, but obscurity is forever.', by: 'Napoleon Bonaparte', tags: ['fire', 'force'] },

  // ─── Julius Caesar ───
  { text: 'Veni, vidi, vici. I came, I saw, I conquered.', by: 'Julius Caesar', tags: ['force', 'fire'] },
  { text: 'I love the name of honor, more than I fear death.', by: 'Julius Caesar', tags: ['force', 'grit'] },
  { text: 'Cowards die many times before their actual deaths.', by: 'Julius Caesar', tags: ['force', 'grit'] },
  { text: 'Experience is the teacher of all things.', by: 'Julius Caesar', tags: ['wisdom', 'craft'] },
  { text: 'As a rule, men worry more about what they can\u2019t see than about what they can.', by: 'Julius Caesar', tags: ['wisdom'] },
  { text: 'It is easier to find men who will volunteer to die than to find those willing to endure pain with patience.', by: 'Julius Caesar', tags: ['grit', 'steel'] },
  { text: 'If you must break the law, do it to seize power: in all other cases observe it.', by: 'Julius Caesar', tags: ['force'] },

  // ─── Marcus Aurelius ───
  { text: 'You have power over your mind — not outside events. Realize this, and you will find strength.', by: 'Marcus Aurelius', tags: ['wisdom', 'grit'] },
  { text: 'Waste no more time arguing what a good man should be. Be one.', by: 'Marcus Aurelius', tags: ['wisdom', 'force'] },
  { text: 'The impediment to action advances action. What stands in the way becomes the way.', by: 'Marcus Aurelius', tags: ['grit', 'steel'] },
  { text: 'Confine yourself to the present.', by: 'Marcus Aurelius', tags: ['wisdom', 'craft'] },
  { text: 'A man\u2019s worth is no greater than the worth of his ambitions.', by: 'Marcus Aurelius', tags: ['force', 'steel'] },
  { text: 'If it is not right, do not do it; if it is not true, do not say it.', by: 'Marcus Aurelius', tags: ['wisdom'] },
  { text: 'When you arise in the morning, think of what a precious privilege it is to be alive — to breathe, to think, to enjoy, to love.', by: 'Marcus Aurelius', tags: ['wisdom'] },
  { text: 'You could leave life right now. Let that determine what you do and say and think.', by: 'Marcus Aurelius', tags: ['force', 'wisdom'] },
  { text: 'The best revenge is to be unlike him who performed the injury.', by: 'Marcus Aurelius', tags: ['wisdom'] },
  { text: 'Do every act of your life as though it were the last act of your life.', by: 'Marcus Aurelius', tags: ['force', 'grit'] },

  // ─── Sun Tzu ───
  { text: 'In the midst of chaos, there is also opportunity.', by: 'Sun Tzu', tags: ['fire', 'craft'] },
  { text: 'Opportunities multiply as they are seized.', by: 'Sun Tzu', tags: ['fire', 'craft'] },
  { text: 'Appear weak when you are strong, and strong when you are weak.', by: 'Sun Tzu', tags: ['craft', 'wisdom'] },
  { text: 'Victorious warriors win first and then go to war; defeated warriors go to war first and then seek to win.', by: 'Sun Tzu', tags: ['craft', 'wisdom'] },
  { text: 'Let your plans be dark and impenetrable as night, and when you move, fall like a thunderbolt.', by: 'Sun Tzu', tags: ['fire', 'force'] },
  { text: 'He will win who knows when to fight and when not to fight.', by: 'Sun Tzu', tags: ['wisdom', 'craft'] },
  { text: 'The supreme art of war is to subdue the enemy without fighting.', by: 'Sun Tzu', tags: ['craft', 'wisdom'] },
  { text: 'In the midst of movement and chaos, keep stillness inside of you.', by: 'Sun Tzu', tags: ['fire', 'wisdom'] },

  // ─── Genghis Khan ───
  { text: 'If you\u2019re afraid, don\u2019t do it. If you\u2019re doing it, don\u2019t be afraid.', by: 'Genghis Khan', tags: ['force', 'fire'] },
  { text: 'An action committed in anger is an action doomed to failure.', by: 'Genghis Khan', tags: ['wisdom', 'craft'] },
  { text: 'There is no good in anything until it is finished.', by: 'Genghis Khan', tags: ['grit', 'steel'] },
  { text: 'Conquering the world on horseback is easy; it is dismounting and governing that is hard.', by: 'Genghis Khan', tags: ['wisdom'] },
  { text: 'The greatest happiness is to vanquish your enemies, to chase them before you, to rob them of their wealth.', by: 'Genghis Khan', tags: ['force', 'fire'] },

  // ─── Hannibal Barca ───
  { text: 'I will either find a way, or make one.', by: 'Hannibal Barca', tags: ['force', 'steel', 'grit'] },
  { text: 'We will either find a way, or make one.', by: 'Hannibal Barca', tags: ['force', 'grit'] },
  { text: 'God has given to man no sharper spur to victory than contempt of death.', by: 'Hannibal Barca', tags: ['force', 'fire'] },

  // ─── Leonidas / Sparta ───
  { text: 'Come and take them.', by: 'Leonidas', tags: ['force', 'fire'] },
  { text: 'A free man has only one master: the law.', by: 'Leonidas', tags: ['steel', 'wisdom'] },
  { text: 'With your shield, or on it.', by: 'Spartan Mothers', tags: ['force', 'grit'] },

  // ─── Cyrus the Great ───
  { text: 'Success always calls for greater generosity — though most people, lost in the darkness of their own egos, treat it as an occasion for greater greed.', by: 'Cyrus the Great', tags: ['wisdom'] },
  { text: 'You cannot be buried in obscurity: you are exposed upon the stage of the world.', by: 'Cyrus the Great', tags: ['force', 'steel'] },
  { text: 'Diversity in counsel, unity in command.', by: 'Cyrus the Great', tags: ['steel', 'wisdom'] },

  // ─── Augustus ───
  { text: 'I found Rome a city of bricks and left it a city of marble.', by: 'Augustus', tags: ['steel', 'craft'] },
  { text: 'Make haste slowly.', by: 'Augustus', tags: ['craft', 'wisdom'] },
  { text: 'He who is braver than men who are not brave is thought to be brave.', by: 'Augustus', tags: ['force'] },

  // ─── Miyamoto Musashi ───
  { text: 'Today is victory over yourself of yesterday; tomorrow is your victory over lesser men.', by: 'Miyamoto Musashi', tags: ['force', 'grit', 'craft'] },
  { text: 'From one thing, know ten thousand things.', by: 'Miyamoto Musashi', tags: ['craft', 'wisdom'] },
  { text: 'Think lightly of yourself and deeply of the world.', by: 'Miyamoto Musashi', tags: ['wisdom'] },
  { text: 'Do nothing which is of no use.', by: 'Miyamoto Musashi', tags: ['craft', 'wisdom'] },
  { text: 'The only reason a warrior is alive is to fight. The only reason a warrior fights is to win.', by: 'Miyamoto Musashi', tags: ['force', 'fire'] },
  { text: 'Perceive that which cannot be seen with the eye.', by: 'Miyamoto Musashi', tags: ['craft', 'wisdom'] },
  { text: 'It is difficult to understand the universe if you only study one planet.', by: 'Miyamoto Musashi', tags: ['craft', 'wisdom'] },
  { text: 'You must understand that there is more than one path to the top of the mountain.', by: 'Miyamoto Musashi', tags: ['craft', 'wisdom'] },

  // ─── Winston Churchill ───
  { text: 'Never, never, never give in.', by: 'Winston Churchill', tags: ['grit', 'steel', 'force'] },
  { text: 'If you\u2019re going through hell, keep going.', by: 'Winston Churchill', tags: ['grit', 'fire'] },
  { text: 'Success is not final, failure is not fatal: it is the courage to continue that counts.', by: 'Winston Churchill', tags: ['grit', 'steel'] },
  { text: 'Victory at all costs, victory in spite of all terror, victory however long and hard the road may be.', by: 'Winston Churchill', tags: ['force', 'grit'] },
  { text: 'Attitude is a little thing that makes a big difference.', by: 'Winston Churchill', tags: ['craft', 'wisdom'] },
  { text: 'The pessimist sees difficulty in every opportunity. The optimist sees opportunity in every difficulty.', by: 'Winston Churchill', tags: ['wisdom'] },

  // ─── Theodore Roosevelt ───
  { text: 'Far better it is to dare mighty things, to win glorious triumphs, even though checkered by failure, than to rank with those poor spirits who neither enjoy much nor suffer much.', by: 'Theodore Roosevelt', tags: ['force', 'fire'] },
  { text: 'Do what you can, with what you have, where you are.', by: 'Theodore Roosevelt', tags: ['grit', 'steel'] },
  { text: 'Believe you can and you\u2019re halfway there.', by: 'Theodore Roosevelt', tags: ['force', 'wisdom'] },
  { text: 'It is not the critic who counts. The credit belongs to the man who is actually in the arena.', by: 'Theodore Roosevelt', tags: ['force', 'grit'] },
  { text: 'Nothing in the world is worth having or worth doing unless it means effort, pain, difficulty.', by: 'Theodore Roosevelt', tags: ['grit', 'steel', 'force'] },
  { text: 'Keep your eyes on the stars, and your feet on the ground.', by: 'Theodore Roosevelt', tags: ['steel', 'wisdom'] },

  // ─── George S. Patton ───
  { text: 'A good plan, violently executed now, is better than a perfect plan next week.', by: 'George S. Patton', tags: ['force', 'fire'] },
  { text: 'Lead me, follow me, or get out of my way.', by: 'George S. Patton', tags: ['force', 'steel'] },
  { text: 'If everyone is thinking alike, then somebody isn\u2019t thinking.', by: 'George S. Patton', tags: ['craft', 'wisdom'] },
  { text: 'The test of success is not what you do when you\u2019re on top. It is how high you bounce when you hit bottom.', by: 'George S. Patton', tags: ['grit', 'steel'] },
  { text: 'Accept the challenges so that you can feel the exhilaration of victory.', by: 'George S. Patton', tags: ['fire', 'force'] },

  // ─── Douglas MacArthur ───
  { text: 'Age wrinkles the body. Quitting wrinkles the soul.', by: 'Douglas MacArthur', tags: ['grit', 'steel'] },
  { text: 'There is no security on this earth; there is only opportunity.', by: 'Douglas MacArthur', tags: ['fire', 'force'] },

  // ─── Seneca ───
  { text: 'Difficulties strengthen the mind, as labor does the body.', by: 'Seneca', tags: ['grit', 'steel', 'force'] },
  { text: 'Luck is what happens when preparation meets opportunity.', by: 'Seneca', tags: ['craft', 'wisdom'] },
  { text: 'It is the power of the mind to be unconquerable.', by: 'Seneca', tags: ['force', 'grit'] },
  { text: 'As long as you live, keep learning how to live.', by: 'Seneca', tags: ['wisdom', 'craft'] },
  { text: 'He suffers more than necessary who suffers before it is necessary.', by: 'Seneca', tags: ['wisdom'] },
  { text: 'No man was ever wise by chance.', by: 'Seneca', tags: ['craft', 'wisdom'] },

  // ─── Epictetus ───
  { text: 'No man is free who is not master of himself.', by: 'Epictetus', tags: ['steel', 'wisdom'] },
  { text: 'It is not what happens to you, but how you react to it that matters.', by: 'Epictetus', tags: ['grit', 'wisdom'] },
  { text: 'First say to yourself what you would be; and then do what you have to do.', by: 'Epictetus', tags: ['force', 'steel'] },
  { text: 'If you want to improve, be content to be thought foolish and stupid.', by: 'Epictetus', tags: ['craft', 'wisdom'] },

  // ─── Bruce Lee ───
  { text: 'Do not pray for an easy life. Pray for the strength to endure a difficult one.', by: 'Bruce Lee', tags: ['grit', 'steel', 'force'] },
  { text: 'Absorb what is useful, reject what is useless, add what is essentially your own.', by: 'Bruce Lee', tags: ['craft', 'wisdom'] },
  { text: 'The successful warrior is the average man, with laser-like focus.', by: 'Bruce Lee', tags: ['craft', 'grit'] },
  { text: 'Defeat is not defeat unless accepted as reality.', by: 'Bruce Lee', tags: ['grit', 'force'] },
  { text: 'Mistakes are always forgivable, if one has the courage to admit them.', by: 'Bruce Lee', tags: ['wisdom'] },
  { text: 'Knowing is not enough, we must apply. Willing is not enough, we must do.', by: 'Bruce Lee', tags: ['force', 'craft'] },

  // ─── Heraclitus ───
  { text: 'Out of every hundred men, ten shouldn\u2019t even be there, eighty are just targets, nine are the real fighters — and we are lucky to have them, for they make the battle. But the one — one is a warrior — and he will bring the others back.', by: 'Heraclitus', tags: ['force', 'grit', 'fire'] },
  { text: 'Character is destiny.', by: 'Heraclitus', tags: ['steel', 'wisdom'] },
  { text: 'No man ever steps in the same river twice.', by: 'Heraclitus', tags: ['craft', 'wisdom'] },
  { text: 'The soul is dyed the color of its thoughts.', by: 'Heraclitus', tags: ['wisdom'] },

  // ─── Frederick the Great ───
  { text: 'L\u2019audace, l\u2019audace, toujours l\u2019audace. Audacity, and again audacity, and always audacity!', by: 'Frederick the Great', tags: ['force', 'fire'] },
  { text: 'He who defends everything defends nothing.', by: 'Frederick the Great', tags: ['craft', 'wisdom'] },

  // ─── Admiral Nelson ───
  { text: 'England expects that every man will do his duty.', by: 'Horatio Nelson', tags: ['steel', 'grit'] },
  { text: 'I cannot command winds and weather.', by: 'Horatio Nelson', tags: ['wisdom'] },

  // ─── George Washington ───
  { text: 'Discipline is the soul of an army. It makes small numbers formidable.', by: 'George Washington', tags: ['steel', 'grit'] },
  { text: 'Truth will ultimately prevail where there is pains taken to bring it to light.', by: 'George Washington', tags: ['wisdom'] },

  // ─── Ulysses S. Grant ───
  { text: 'I propose to fight it out on this line if it takes all summer.', by: 'Ulysses S. Grant', tags: ['grit', 'steel'] },
  { text: 'In every battle there comes a time when both sides consider themselves beaten; then he who continues the attack wins.', by: 'Ulysses S. Grant', tags: ['grit', 'force'] },

  // ─── William Tecumseh Sherman ───
  { text: 'I will make this march and make Georgia howl.', by: 'William T. Sherman', tags: ['fire', 'force'] },
  { text: 'War is hell.', by: 'William T. Sherman', tags: ['fire', 'grit'] },

  // ─── Cicero ───
  { text: 'A nation can survive its fools, and even the ambitious. But it cannot survive treason from within.', by: 'Cicero', tags: ['wisdom'] },
  { text: 'The life of the dead is placed in the memory of the living.', by: 'Cicero', tags: ['wisdom'] },
  { text: 'While there is life, there is hope.', by: 'Cicero', tags: ['grit', 'wisdom'] },

  // ─── Plutarch / Plato / Socrates ───
  { text: 'The measure of a man is the way he bears up under misfortune.', by: 'Plutarch', tags: ['grit', 'steel'] },
  { text: 'The beginning is the most important part of the work.', by: 'Plato', tags: ['craft', 'wisdom'] },
  { text: 'Know thyself.', by: 'Socrates', tags: ['wisdom', 'craft'] },
  { text: 'The unexamined life is not worth living.', by: 'Socrates', tags: ['wisdom'] },

  // ─── Viktor Frankl ───
  { text: 'When we are no longer able to change a situation, we are challenged to change ourselves.', by: 'Viktor Frankl', tags: ['grit', 'wisdom'] },
  { text: 'Those who have a \u2018why\u2019 to live, can bear with almost any \u2018how\u2019.', by: 'Viktor Frankl', tags: ['grit', 'steel'] },

  // ─── William Barret Travis / Alamo ───
  { text: 'Victory or death.', by: 'William Barret Travis', tags: ['force', 'fire'] },

  // ─── Frederick Douglass ───
  { text: 'If there is no struggle, there is no progress.', by: 'Frederick Douglass', tags: ['grit', 'force'] },

  // ─── Abraham Lincoln ───
  { text: 'The best way to predict your future is to create it.', by: 'Abraham Lincoln', tags: ['steel', 'craft'] },
  { text: 'I walk slowly, but I never walk backward.', by: 'Abraham Lincoln', tags: ['grit', 'steel'] },

  // ─── John Paul Jones ───
  { text: 'I have not yet begun to fight.', by: 'John Paul Jones', tags: ['force', 'grit', 'fire'] },

  // ─── Saladin ───
  { text: 'Wait until after the victory for praise.', by: 'Saladin', tags: ['wisdom', 'craft'] },

  // ─── Hannibal / Scipio Africanus ───
  { text: 'I came not to make war on the Italians, but to aid the Italians against Rome.', by: 'Hannibal Barca', tags: ['craft'] },
  { text: 'I will take a Roman peace, not beg for it.', by: 'Scipio Africanus', tags: ['force'] },

  // ─── William Wallace (attributed) ───
  { text: 'They may take our lives, but they will never take our freedom.', by: 'William Wallace (attributed)', tags: ['force', 'grit'] },

  // ─── Emiliano Zapata ───
  { text: 'It is better to die on your feet than to live on your knees.', by: 'Emiliano Zapata', tags: ['force', 'grit'] },

  // ─── Miscellaneous great men ───
  { text: 'Whoever fights monsters should see to it that in the process he does not become a monster.', by: 'Friedrich Nietzsche', tags: ['wisdom'] },
  { text: 'That which does not kill us makes us stronger.', by: 'Friedrich Nietzsche', tags: ['grit', 'force'] },
  { text: 'He who has a why to live for can bear almost any how.', by: 'Friedrich Nietzsche', tags: ['grit', 'steel'] },
  { text: 'No price is too high to pay for the privilege of owning yourself.', by: 'Friedrich Nietzsche', tags: ['steel', 'wisdom'] },
  { text: 'The man of knowledge must be able not only to love his enemies, but also to hate his friends.', by: 'Friedrich Nietzsche', tags: ['wisdom'] },

  // ─── Additional ancients / moderns ───
  { text: 'Fortune favors the bold.', by: 'Virgil', tags: ['force', 'fire'] },
  { text: 'Against me the tide of fortune rises. I will not be shaken.', by: 'Horace', tags: ['grit', 'steel'] },
  { text: 'He conquers who endures.', by: 'Persius', tags: ['grit', 'steel'] },
  { text: 'Struggle is the father of all things.', by: 'Heraclitus', tags: ['grit', 'force'] },
  { text: 'In the end we will all become the stories we tell about ourselves.', by: 'Edmund Hillary', tags: ['craft', 'wisdom'] },
  { text: 'It is not the mountain we conquer, but ourselves.', by: 'Edmund Hillary', tags: ['grit', 'force', 'steel'] },

  // ─── More Napoleon (worth multiple) ───
  { text: 'A man will fight harder for his interests than for his rights.', by: 'Napoleon Bonaparte', tags: ['craft', 'wisdom'] },
  { text: 'The battlefield is a scene of constant chaos. The winner will be the one who controls that chaos — both his own and the enemy\u2019s.', by: 'Napoleon Bonaparte', tags: ['fire', 'craft'] },
  { text: 'Great ambition is the passion of a great character.', by: 'Napoleon Bonaparte', tags: ['force', 'steel'] },
  { text: 'The strong man is the one who is able to intercept at will the communication between the senses and the mind.', by: 'Napoleon Bonaparte', tags: ['steel', 'wisdom'] },

  // ─── More Aurelius ───
  { text: 'Begin the morning by saying to thyself, I shall meet with the busybody, the ungrateful, arrogant — still I must do what\u2019s right.', by: 'Marcus Aurelius', tags: ['grit', 'wisdom'] },
  { text: 'What we do now echoes in eternity.', by: 'Marcus Aurelius', tags: ['force', 'steel'] },
  { text: 'Reject your sense of injury, and the injury itself disappears.', by: 'Marcus Aurelius', tags: ['wisdom'] },
  { text: 'Accept the things to which fate binds you, and love the people with whom fate brings you together — but do so with all your heart.', by: 'Marcus Aurelius', tags: ['wisdom'] },

  // ─── Aristotle ───
  { text: 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.', by: 'Aristotle', tags: ['craft', 'steel'] },
  { text: 'The hardest victory is the victory over self.', by: 'Aristotle', tags: ['grit', 'force'] },
  { text: 'Patience is bitter, but its fruit is sweet.', by: 'Aristotle', tags: ['grit', 'wisdom'] },

  // ─── Thomas Paine ───
  { text: 'The harder the conflict, the more glorious the triumph.', by: 'Thomas Paine', tags: ['force', 'grit'] },
  { text: 'These are the times that try men\u2019s souls.', by: 'Thomas Paine', tags: ['grit', 'steel'] },

  // ─── Misc ───
  { text: 'The flame that burns twice as bright burns half as long.', by: 'Lao Tzu', tags: ['fire', 'wisdom'] },
  { text: 'Mastering others is strength. Mastering yourself is true power.', by: 'Lao Tzu', tags: ['steel', 'wisdom', 'force'] },
  { text: 'A journey of a thousand miles begins with a single step.', by: 'Lao Tzu', tags: ['steel', 'grit'] },
  { text: 'The best fighter is never angry.', by: 'Lao Tzu', tags: ['craft', 'wisdom'] },

  // ─── Thucydides ───
  { text: 'The secret of happiness is freedom; the secret of freedom is courage.', by: 'Thucydides', tags: ['force', 'grit'] },
  { text: 'The strong do what they can, and the weak suffer what they must.', by: 'Thucydides', tags: ['force', 'steel'] },

  // ─── Emerson / Goethe ───
  { text: 'What lies behind us and what lies before us are tiny matters compared to what lies within us.', by: 'Ralph Waldo Emerson', tags: ['steel', 'wisdom'] },
  { text: 'Do the thing, and you shall have the power.', by: 'Ralph Waldo Emerson', tags: ['force', 'grit'] },
  { text: 'Be bold, and mighty forces will come to your aid.', by: 'Johann Wolfgang von Goethe', tags: ['force', 'fire'] },
  { text: 'Knowing is not enough; we must apply. Willing is not enough; we must do.', by: 'Johann Wolfgang von Goethe', tags: ['force', 'craft'] },

  // ─── More warriors ───
  { text: 'Better to sweat in training than to bleed in battle.', by: 'Spartan Proverb', tags: ['grit', 'craft', 'force'] },
  { text: 'The more you sweat in peace, the less you bleed in war.', by: 'Sun Tzu', tags: ['grit', 'craft'] },
  { text: 'The warrior of light is a believer. Because he believes in miracles, miracles begin to happen.', by: 'Paulo Coelho', tags: ['wisdom'] },
  { text: 'A warrior is a hunter. He calculates everything. That\u2019s control. But once his calculations are over, he acts. He lets go. That\u2019s abandon.', by: 'Carlos Castaneda', tags: ['craft', 'fire'] },

  // ─── Vince Lombardi ───
  { text: 'The greatest accomplishment is not in never falling, but in rising again after you fall.', by: 'Vince Lombardi', tags: ['grit', 'steel'] },
  { text: 'Perfection is not attainable. But if we chase perfection we can catch excellence.', by: 'Vince Lombardi', tags: ['craft', 'force'] },
  { text: 'Fatigue makes cowards of us all.', by: 'Vince Lombardi', tags: ['grit', 'steel'] },

  // ─── Navy SEAL / modern ───
  { text: 'The only easy day was yesterday.', by: 'Navy SEALs', tags: ['grit', 'steel', 'force'] },
  { text: 'Discipline equals freedom.', by: 'Jocko Willink', tags: ['steel', 'craft'] },
  { text: 'Get after it.', by: 'Jocko Willink', tags: ['force', 'fire'] },

  // ─── Henry V / Shakespeare ───
  { text: 'We few, we happy few, we band of brothers.', by: 'Henry V', tags: ['grit', 'steel'] },
  { text: 'Once more unto the breach, dear friends, once more.', by: 'Henry V', tags: ['force', 'fire'] },

  // ─── Closing ─── final high-impact quotes
  { text: 'I would rather die standing than live on my knees.', by: 'Euripides (attributed)', tags: ['force', 'grit'] },
  { text: 'Nothing is impossible, the word itself says I\u2019m possible.', by: 'Audrey Hepburn', tags: ['force', 'fire'] },
  { text: 'You miss 100% of the shots you don\u2019t take.', by: 'Wayne Gretzky', tags: ['fire', 'force'] },
  { text: 'The man who moves a mountain begins by carrying away small stones.', by: 'Confucius', tags: ['grit', 'steel'] },
  { text: 'It does not matter how slowly you go as long as you do not stop.', by: 'Confucius', tags: ['grit', 'steel'] },
  { text: 'Our greatest glory is not in never falling, but in rising every time we fall.', by: 'Confucius', tags: ['grit', 'steel'] },
];

// Intensity per day of week (0=Mon, 6=Sun in our program)
const DAY_INTENSITY: Record<number, Quote['tags'][number][]> = {
  0: ['force', 'fire'],        // Push Strength — raw force
  1: ['grit', 'force'],        // Pull Strength — grit
  2: ['steel', 'grit'],        // Legs — foundation
  3: ['fire', 'force'],        // Cardio — chaos/fire
  4: ['craft', 'force'],       // Push Hyp — craft
  5: ['craft', 'grit'],        // Pull Hyp — craft
  6: ['wisdom'],               // Recovery — wisdom
};

const hashDate = (iso: string): number => {
  let h = 2166136261;
  for (let i = 0; i < iso.length; i++) {
    h ^= iso.charCodeAt(i);
    h = (h * 16777619) >>> 0;
  }
  return h;
};

export function getQuoteForDay(dayIndex: number, dateISO: string): Quote {
  const preferred = DAY_INTENSITY[dayIndex] ?? [];
  const matching = quotes.filter(q => q.tags.some(t => (preferred as readonly string[]).includes(t)));
  const pool = matching.length > 0 ? matching : quotes;
  const seed = hashDate(dateISO + ':' + dayIndex);
  return pool[seed % pool.length];
}

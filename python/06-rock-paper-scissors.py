import random

def get_computer_move():
    number = random.randint(0, 2)
    computer_move = ''

    if number == 0:
        computer_move = 'rock'
    elif number == 1:
        computer_move = 'paper'
    elif number == 2:
        computer_move = 'scissors' 
    return computer_move

print(get_computer_move())

result = ''
is_continue = True
while is_continue:
    computer_move = get_computer_move()
    
    player_move = input('Choose a move between "rock", "paper", or "scissors": ')

    if computer_move == player_move:
        result = 'It\'s a tie'
    elif computer_move == 'rock' and player_move == 'paper':
        result = 'You win!'
    elif computer_move == 'paper' and player_move == 'scissors':
        result = 'You win!'
    elif computer_move == 'scissors' and player_move == 'rock':
        result = 'You win!'
    else:
        result = 'You lose'

    print(f'You picked {player_move}, Computer picked {computer_move}, {result}')
    play_game = input('Select "yes" if you want to continue or select "no" if you want to quit: ')
    if play_game == 'no':
        is_continue = False




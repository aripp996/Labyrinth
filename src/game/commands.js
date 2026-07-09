/**
 * src/game/commands.js
 * Centralized registry of all available programming commands in Labyrinth.
 * This separates the data from the UI to make future additions simple.
 */

export const CHEATSHEET_CATEGORIES = [
    {
        id: 'movement',
        title: 'MOVEMENT',
        commands: [
            {
                syntax: 'move_up()',
                icon: 'fa-arrow-up',
                description: 'Move the robot upward.'
            },
            {
                syntax: 'move_down()',
                icon: 'fa-arrow-down',
                description: 'Move the robot downward.'
            },
            {
                syntax: 'move_left()',
                icon: 'fa-arrow-left',
                description: 'Move the robot left.'
            },
            {
                syntax: 'move_right()',
                icon: 'fa-arrow-right',
                description: 'Move the robot right.'
            }
        ]
    },
    {
        id: 'action',
        title: 'ACTION',
        commands: [
            {
                syntax: 'collect()',
                icon: 'fa-star',
                description: 'Collect the star.'
            }
        ]
    }
    // Future expansion:
    // { id: 'logic', title: 'LOGIC', commands: [ { syntax: 'repeat()', ... } ] }
];

/**
 * The CWP mark, < heart >, drawn as a grid of blocks for the 3D entrance. `#` is a block, `.` is
 * empty. Columns 0-3 and 15-18 are the brackets; the heart sits between them.
 */
export const LOGO_ROWS: readonly string[] = [
  '...#..##...##..#.....',
  '..#..####.####..#....',
  '.#...#########...#...',
  '#.....#######.....#..',
  '.#.....#####.....#...',
  '..#.....###.....#....',
  '...#.....#.....#.....',
]

const HEART_COLUMNS = { from: 5, to: 13 } as const

export interface LogoCell {
  readonly x: number
  readonly y: number
  readonly part: 'bracket' | 'heart'
  /** 0 at the left edge, 1 at the right: used to sweep the blocks in from one side. */
  readonly across: number
}

/** One cell per block, in grid units, centred on the origin with y pointing up. */
export function logoCells(): readonly LogoCell[] {
  const width = Math.max(...LOGO_ROWS.map((row) => row.lastIndexOf('#'))) + 1
  const height = LOGO_ROWS.length
  return LOGO_ROWS.flatMap((row, rowIndex) =>
    row.split('').flatMap((char, column) =>
      char === '#'
        ? [
            {
              x: column - (width - 1) / 2,
              y: (height - 1) / 2 - rowIndex,
              part: column >= HEART_COLUMNS.from && column <= HEART_COLUMNS.to ? 'heart' : 'bracket',
              across: column / (width - 1),
            } satisfies LogoCell,
          ]
        : [],
    ),
  )
}

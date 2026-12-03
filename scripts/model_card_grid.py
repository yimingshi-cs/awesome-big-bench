"""Read top-level HTML tables without losing colspan, rowspan or row/column orientation."""
from html.parser import HTMLParser


class TableGrids(HTMLParser):
    def __init__(self):
        super().__init__()
        self.depth = 0
        self.tables = []
        self.row = self.cell = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'table':
            self.depth += 1
            if self.depth == 1:
                self.rows = []
                self.ident = a.get('id', '')
        elif self.depth == 1 and tag == 'tr':
            self.row = (self.getpos()[0], [])
        elif self.depth == 1 and self.row is not None and tag in ('td', 'th'):
            self.cell = (int(a.get('rowspan', 1)), int(a.get('colspan', 1)), [])
        elif tag == 'br' and self.cell is not None:
            self.cell[2].append(' ')

    def handle_data(self, data):
        if self.cell is not None:
            self.cell[2].append(data)

    def handle_endtag(self, tag):
        if self.depth == 1 and tag in ('td', 'th') and self.cell is not None:
            down, across, pieces = self.cell
            self.row[1].append((down, across, ' '.join(''.join(pieces).split())))
            self.cell = None
        elif self.depth == 1 and tag == 'tr' and self.row is not None:
            self.rows.append(self.row)
            self.row = None
        elif tag == 'table' and self.depth:
            self.depth -= 1
            if not self.depth:
                self.tables.append((self.ident, expand(self.rows)))


def expand(rows):
    result, spans = [], {}
    for i, (line, row) in enumerate(rows):
        col = 0
        for down, across, text in row:
            while (i, col) in spans:
                col += 1
            for dy in range(down):
                for dx in range(across):
                    if (i+dy, col+dx) in spans:
                        raise ValueError('Overlapping cells in report table')
                    spans[i+dy, col+dx] = text
            col += across
        result.append((line, [spans[i, j] for j in range(max((c for (r,c) in spans if r==i),default=-1)+1)]))
    return result


def grids(body):
    parser = TableGrids()
    parser.feed(body)
    parser.close()
    return parser.tables

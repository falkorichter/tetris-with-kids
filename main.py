

class TwoByOne:
    # The __init__ method is a constructor that sets up the object
    def __init__(self, x, y, direction):
        self.x = x        # Attribute
        self.y = y      # Attribute
        self.direction = direction      # Default value

spielfeld = {}

firstBlock = TwoByOne(2,2,"down")
secondBlock = TwoByOne(3,2,"down")

blocks = [firstBlock, secondBlock]

for block in blocks:
    spielfeld[block.x, block.y] = 1

def on_forever():
    pass
basic.forever(on_forever)

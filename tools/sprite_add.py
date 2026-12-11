# One step from a Gemini sprite sheet to the game: cleans it and saves sprites/<game id>.png.
# Usage: python tools/sprite_add.py <name> [image] [rows]   (image defaults to sprites_src/<name>.png; 4x4 grid: down, right, up, attack)
# Names: kairos agnes bram naomi theo lucas cassie dess zoe nia moth basil seth cain
import sys, os, shutil, subprocess
ID = {'agnes': 'ines', 'naomi': 'noemi', 'lucas': 'lucan', 'cassie': 'cass'}
name = sys.argv[1].lower(); gid = ID.get(name, name)
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = sys.argv[2] if len(sys.argv) > 2 else os.path.join(root, 'sprites_src', name + '.png')
tmp = os.path.join(root, 'out', 'sprite_' + name)
rows = sys.argv[3] if len(sys.argv) > 3 else '4'
subprocess.check_call([sys.executable, os.path.join(root, 'tools', 'sprite_clean.py'), src, '4', rows, tmp, '--w', '96', '--h', '128', '--height', '116', '--colors', '64'])
os.makedirs(os.path.join(root, 'sprites'), exist_ok=True)
shutil.copy(os.path.join(tmp, 'frames.png'), os.path.join(root, 'sprites', gid + '.png'))
print('added', name, '->', 'sprites/' + gid + '.png', '· preview:', os.path.join(tmp, 'preview_x6.png'))

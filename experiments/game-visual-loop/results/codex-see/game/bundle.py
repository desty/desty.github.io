# Classic-script fallback for browsers that disallow module imports over file://
from pathlib import Path
import re
def names(s):
    return ','.join(':'.join(reversed(x.strip().split(' as '))) for x in s.split(',') if x.strip())
def wrap(s):
    return re.sub(r'^export \{ (.*?) \};',lambda m:'return {'+names(m[1])+'};',s,flags=re.M)
core=Path('lib/three.core.js').read_text()
mod=Path('lib/three.module.js').read_text()
mod=re.sub(r"^import (.*?) from './three.core.js';",r'const \1=core;',mod,flags=re.M)
mod=re.sub(r"^export \{ (.*?) \} from './three.core.js';",lambda m:'const shared={'+','.join(x.strip().split(' as ')[-1]+':core.'+x.strip().split(' as ')[0] for x in m[1].split(','))+'};',mod,flags=re.M)
Path('lib/offline.js').write_text('window.THREE=(()=>{const core=(()=>{'+wrap(core)+'})();'+wrap(mod).replace('return {ACESFilmicToneMapping,','return {...shared,ACESFilmicToneMapping,')+'})();')

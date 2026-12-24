from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools import subset
from shutil import copyfile
import re,json
out=Path('public/type');out.mkdir(exist_ok=True,parents=True)
root=Path('node_modules/@fontsource')
for family in ['ma-shan-zheng','noto-serif-sc','cinzel']:
    copyfile(root/family/'LICENSE',out/(family+'-LICENSE.txt'))
copyfile(root/'cinzel/files/cinzel-latin-500-normal.woff2',out/'roman.woff2')
for family,w,name,chars in [('ma-shan-zheng',400,'ink','雾港残灯胜利惜败平局沉没逃生'),('noto-serif-sc',600,'song','雾港残灯开始游戏角色档案玩法指南系统设置出发选择阵营返回求生者猎手加入对抗缚魂人行旅者渡夜守望者重来再战一局继续退出确认关闭撤离结算音效画面操作指南如何游玩天赋特质技能随身物品装备能力配装更换沉于潮汐生还幽灵潮井引航者魇修师医信使领航员沈砚余烁林苓季舟长明微光星冕执个人记录本地段位胜率场次对战记录停泊处我的鸣钟之海最新当前第册卷备战大厅胜利平局惜败命运暗流与风启程潮声渡雾旧城回响')]:
    need=set(map(ord,chars)); rules=[]
    for p in sorted((root/family/'files').glob(f'{family}-*-{w}-normal.woff2')):
        if not need:break
        f=TTFont(p); present=need&set(f.getBestCmap())
        if not present:continue
        need-=present
        opt=subset.Options();opt.layout_features=[];opt.flavor='woff2'
        sub=subset.Subsetter(opt);sub.populate(unicodes=present);sub.subset(f)
        dest=name+str(len(rules))+'.woff2';f.save(out/dest)
        codes=','.join('U+%04X'%v for v in present)
        rules.append('@font-face{font-family:'+name+';src:url(/type/'+dest+') format("woff2");font-display:swap;unicode-range:'+codes+'}')
    print(name,len(rules),'missing', ''.join(map(chr,need)))
    (out/(name+'.css')).write_text('\n'.join(rules),encoding='utf8')

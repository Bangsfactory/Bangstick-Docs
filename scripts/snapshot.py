"""Import a reviewed Bangstick help snapshot. Never run an app function."""
import sys, re, json, csv
from pathlib import Path

data = Path(__file__).resolve().parents[1] / "data"
def read(f):
    return Path(f).read_text(encoding="utf-8-sig").strip()

def table(name):
    with (data/(name+".tsv")).open(encoding="utf8") as f:
        return list(csv.DictReader(f, delimiter="\t"))

apps = [x['id'] for x in table("apps")]
shell = [x['name'] for x in table("shell")]
def app_commands():
    for app in apps:
        o = json.loads(read(app+".json"))
        if o['has_more'] or len(o['functions']) != o['total']:
            raise ValueError(f"Collect all pages for {app} before publishing.")
        for row in o['functions']:
            name = row['command']
            if name in o['collisions'] or 'saved page action' in row.get('description','').lower():
                continue
            if not re.fullmatch(r"[a-z0-9-]+(?: [a-z0-9-]+)*", name):
                raise ValueError("Review command name: "+name)
            yield app+" "+name

def children(path, text):
    if "Commands:\n" not in text or path == "reverse":
        return
    for s in text.split("Commands:\n",1)[1].splitlines():
        hit = re.match(r"^  ([a-z][a-z0-9-]*)  +",s) or re.match(r"^- .bangs "+re.escape(path)+r" ([a-z0-9-]+)",s)
        if hit:
            yield path+" "+hit[1]

def help_file(name):
    folder = 'base' if ' ' not in name else ('extra' if name.split()[0] in shell else 'details')
    return Path(folder,name.replace(' ','_')+'.txt')

def shell_names():
    todo = shell.copy()
    seen = set()
    while todo:
        path = todo.pop()
        if path in seen:
            continue
        seen.add(path)
        yield path
        f = help_file(path)
        if f.is_file() and len(path.split()) < 5:
            todo.extend(children(path,read(f)))

def dump(name,obj):
    (data/name).write_text(json.dumps(obj, ensure_ascii=False, indent=1)+"\n",encoding="utf8")

def export():
    inventory={}
    for app in apps:
        text=read(help_file(app))
        title,version=text.splitlines()[0].rsplit(" ",1)
        opener=re.search(r"^Open this application: (.+)$",text,re.M)
        inventory[app]={"title":title,"version":version,"open":opener[1] if opener else None}
    records={}
    for name in sorted([*app_commands(),*shell_names()]):
        txt=read(help_file(name))
        if not txt.startswith("Usage: bangs " + name):
            raise ValueError("Check syntax for "+name)
        if name=="reverse":
            txt=txt.split("Commands:",1)[0].strip()
        if name.split()[0] in apps:
            txt=txt.split("Argument template (",1)[0].strip()
        records[name]=txt
    dump("registry.json",inventory)
    dump("help.json",records)
    print(len(inventory),"apps and",len(records),"help entries. Review changes before committing.")
    if Path('root.txt').exists():
        roots=set(re.findall(r"^- .bangs ([a-z0-9-]+)",read("root.txt"),re.M))
        print("Review newly exposed namespaces", sorted(roots-set(apps+shell)))
    if Path('apps.txt').exists():
        found=set(re.findall(r"^- .bangs ([a-z0-9-]+) --help",read("apps.txt"),re.M))
        print(len(found-set(apps)),"other local apps excluded. Review release scope separately.")

if __name__=="__main__":
    if sys.argv[1]=="list":
        print("\n".join(app_commands()))
    elif sys.argv[1]=="groups":
        for path in sorted(shell_names()):
            if not help_file(path).exists():
                print(path)
    elif sys.argv[1]=="export":
        export()

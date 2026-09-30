"""Exact rational row-operation traces. No dependencies and no floating point."""
from fractions import Fraction as F
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parent
CASES={
 '22-2':([[0,1,0,3],[0,2,0,6]],'symbolic'),
 '22-3':([[1,1,1],[1,1,1]],[1,2]),
 '22-4a':([[1,2,2],[2,4,5]],[1,4]),
 '22-4b':([[1,2,2],[2,4,4]],[1,4]),
 '22-5a':([[1,2,0,1],[0,1,1,0],[1,2,0,1]],[0,0,0]),
 '22-5b':([[1,2,3],[4,5,6],[7,8,9]],[0,0,0]),
 '22-6':([[0,0],[1,2],[0,0],[3,6]],'symbolic'),
 '22-8a':([[0,0,0],[0,0,3],[2,4,6]],[0,0,0]),
 '22-12':([[1,2,0,3],[2,4,0,7]],'symbolic'),
 '22-29':([[2,4,6,4],[2,5,7,6],[2,3,5,2]],[4,3,5]),
 '22-35':([[1,2,-2],[2,5,-4],[4,9,-8]],'symbolic'),
 '22-36a':([[1,3,3],[2,6,9],[-1,-3,3]],[1,5,5]),
 '22-36b':([[1,3,1,2],[2,6,4,8],[0,0,2,4]],[1,3,1]),
 '22-45':([[1,2,3],[0,0,4]],[5,8]),
 '22-49a':([[1,2,2,4,6],[1,2,3,6,9],[0,0,1,2,3]],[0,0,0]),
 '22-49b':([[2,4,2],[0,4,4],[0,8,8]],[0,0,0]),
 '22-56':([[1,0,2,3],[1,3,2,0],[2,0,4,9]],[2,5,10]),
 '23-3a':([[1,2,3],[3,1,2],[2,3,1]],[0,0,0]),
 '23-4':([[1,1,1,2],[0,1,1,3],[0,0,1,4]],[0,0,0]),
 '23-15':([[1,1,0],[1,3,1],[3,1,-1]],[0,0,0]),
 '23-18a':([[1,2,0],[1,1,0],[0,0,2]],[3,4,5]),
 '23-18b':([[1,2,0,0],[2,5,0,0],[0,0,2,0]],'symbolic'),
 '23-23':([[1,3,2],[0,1,1],[1,3,2]],[0,0,0])
}
def num(x):return str(x).replace('-','−')
def polynomial(v):
    out=''
    for j,x in enumerate(v):
        if not x:continue
        symbol='' if j==0 else 'b'+str(j).translate(str.maketrans('0123456789','₀₁₂₃₄₅₆₇₈₉'))
        term=('' if symbol and abs(x)==1 else str(abs(x)))+symbol
        out+=('−' if x<0 else ('+' if out else ''))+term
    return out or '0'
def generate(a,b):
    m,n=len(a),len(a[0]); original=[[F(x) for x in row] for row in a]
    symbolic=b=='symbolic'
    rhs=[[F(0)]*(m+1) for _ in a]
    for i in range(m):rhs[i][i+1 if symbolic else 0]=F(1 if symbolic else b[i])
    original_rhs=[r[:] for r in rhs]; a=[r[:] for r in original]
    e=[[F(int(i==j)) for j in range(m)] for i in range(m)]
    steps=[]
    def snapshot(title,reason):
        # Verify every displayed row against the original system with its accumulated E.
        assert [[sum(e[i][k]*original[k][j] for k in range(m)) for j in range(n)] for i in range(m)]==a
        assert [[sum(e[i][k]*original_rhs[k][j] for k in range(m)) for j in range(m+1)] for i in range(m)]==rhs
        steps.append({'title':title,'reason':reason,'rows':[[num(x) for x in a[i]]+[polynomial(rhs[i])] for i in range(m)],'split':n})
    def swap(i,j):
        a[i],a[j]=a[j],a[i];rhs[i],rhs[j]=rhs[j],rhs[i];e[i],e[j]=e[j],e[i]
        snapshot(f'R{i+1} ↔ R{j+1}',f'0이 아닌 피벗을 위로 올리기 위해 {i+1}행과 {j+1}행을 교환합니다. 우변도 같이 이동합니다.')
    def scale(i,s):
        pivot=1/s
        a[i]=[s*x for x in a[i]];rhs[i]=[s*x for x in rhs[i]];e[i]=[s*x for x in e[i]]
        snapshot(f'R{i+1} ← ({num(s)})R{i+1}',f'피벗 {num(pivot)}을 1로 만들기 위해 행 전체에 {num(s)}을 곱합니다. 오른쪽 우변에도 같은 수를 곱합니다.')
    def add(i,j,s,col):
        old=a[i][col];pivot=a[j][col]
        a[i]=[x+s*y for x,y in zip(a[i],a[j])];rhs[i]=[x+s*y for x,y in zip(rhs[i],rhs[j])];e[i]=[x+s*y for x,y in zip(e[i],e[j])]
        snapshot(f'R{i+1} ← R{i+1} + ({num(s)})R{j+1}',f'{col+1}열의 {num(old)}을 없앱니다. 이 성분은 {num(old)}+({num(s)})×({num(pivot)})=0이 됩니다. 나머지 모든 성분과 우변에도 이 연산을 적용합니다. R{j+1}은 현재 화면의 갱신된 행입니다.')
    snapshot('처음의 첨가행렬 [A | b]','왼쪽은 미지수의 계수, 세로선 오른쪽은 우변입니다. 한 행은 하나의 방정식입니다. 동차식에서는 오른쪽이 전부 0입니다.')
    pivots=[];r=0
    for c in range(n):
        i=next((i for i in range(r,m) if a[i][c]),None)
        if i is None:continue
        if i!=r:swap(i,r)
        for j in range(r+1,m):
            if a[j][c]:add(j,r,-a[j][c]/a[r][c],c)
        pivots.append((r,c));r+=1
        if r==m:break
    snapshot('사다리꼴 U와 바뀐 우변 c','여기까지가 아래쪽을 지우는 가우스 소거입니다. 비영행마다 첫 0 아닌 성분이 피벗입니다. 이제 피벗을 1로 만들고 그 위쪽도 지워 기약형 R을 얻습니다.')
    for i,c in reversed(pivots):
        if a[i][c]!=1:scale(i,1/a[i][c])
        for j in range(i):
            if a[j][c]:add(j,i,-a[j][c],c)
    snapshot('최종 기약형 [R | d]','피벗 열에서는 피벗 1을 제외한 모든 성분이 0입니다. 왼쪽이 영행이면 그 우변이 0인지 확인하고, 피벗이 없는 열의 변수를 자유변수로 정합니다.')
    return steps
traces={k:generate(*v) for k,v in CASES.items()}
(ROOT/'dist/elimination-traces.js').write_text('window.ELIMINATION_TRACES='+json.dumps(traces,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
print(f'Verified {len(traces)} exact traces, {sum(map(len,traces.values()))} displayed matrices: every stage satisfies transformed A=EA and b=Eb.')

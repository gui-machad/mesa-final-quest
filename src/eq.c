#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <omp.h>
// cards 0..51: rank = c/4 (0=2 ... 12=A), suit = c%4
static inline uint64_t rng(uint64_t *s){*s^=*s<<13;*s^=*s>>7;*s^=*s<<17;return *s;}
static int eval7(const int*c){
  int rc[13]={0},sc[4]={0}; int sm[4]={0};
  for(int i=0;i<7;i++){int r=c[i]>>2,s=c[i]&3;rc[r]++;sc[s]++;sm[s]|=1<<r;}
  int fs=-1;for(int s=0;s<4;s++)if(sc[s]>=5)fs=s;
  int mask=0;for(int r=0;r<13;r++)if(rc[r])mask|=1<<r;
  #define STR(m,out) {out=-1;int mm=(m)|(((m)>>12)&1?0:0);for(int hi=12;hi>=4;hi--){if(((m)>>(hi-4)&31)==31){out=hi;break;}} if(out<0&&((m)&0x100F)==0x100F)out=3;}
  if(fs>=0){int sf;STR(sm[fs],sf); if(sf>=0)return (8<<20)|sf;
    int k=0,v=0;for(int r=12;r>=0&&k<5;r--)if(sm[fs]>>r&1){v=v<<4|r;k++;} return (5<<20)|v;}
  int quad=-1,trip[2]={-1,-1},nt=0,pr[3]={-1,-1,-1},np=0;
  for(int r=12;r>=0;r--){if(rc[r]==4&&quad<0)quad=r;else if(rc[r]==3){if(nt<2)trip[nt++]=r;}else if(rc[r]==2){if(np<3)pr[np++]=r;}}
  if(quad>=0){int k=-1;for(int r=12;r>=0;r--)if(rc[r]&&r!=quad){k=r;break;}return (7<<20)|(quad<<4)|k;}
  if(nt>=1&&(nt>=2||np>=1)){int p=nt>=2?trip[1]:-1; if(np>=1&&pr[0]>p)p=pr[0]; return (6<<20)|(trip[0]<<4)|p;}
  int st;STR(mask,st); if(st>=0)return (4<<20)|st;
  if(nt==1){int v=trip[0],k=0;for(int r=12;r>=0&&k<2;r--)if(rc[r]&&r!=trip[0]){v=v<<4|r;k++;}return (3<<20)|v;}
  if(np>=2){int v=pr[0]<<4|pr[1];int k=-1;for(int r=12;r>=0;r--)if(rc[r]&&r!=pr[0]&&r!=pr[1]){k=r;break;}return (2<<20)|(v<<4)|k;}
  if(np==1){int v=pr[0],k=0;for(int r=12;r>=0&&k<3;r--)if(rc[r]&&r!=pr[0]){v=v<<4|r;k++;}return (1<<20)|v;}
  {int v=0,k=0;for(int r=12;r>=0&&k<5;r--)if(rc[r]){v=v<<4|r;k++;}return v;}
}
// hand idx i(row),j(col): 0=A..12=2 display; convert to rank 12-i
static void pick(int i,int j,uint64_t*s,int*a,int*b){
  int hi=12-(i<j?i:j), lo=12-(i<j?j:i);
  if(i==j){ int s1=rng(s)%4,s2; do{s2=rng(s)%4;}while(s2==s1); *a=hi*4+s1;*b=lo*4+s2;}
  else if(i<j){ int s1=rng(s)%4; *a=hi*4+s1;*b=lo*4+s1;}
  else { int s1=rng(s)%4,s2; do{s2=rng(s)%4;}while(s2==s1); *a=hi*4+s1;*b=lo*4+s2;}
}
int main(int argc,char**argv){
  int N=argc>1?atoi(argv[1]):20000;
  static double eq[169][169];
  #pragma omp parallel for schedule(dynamic)
  for(int h1=0;h1<169;h1++){
    uint64_t s=88172645463325252ULL^(h1*2654435761ULL+1);
    for(int h2=h1;h2<169;h2++){
      double w=0;int cnt=0;
      for(int n=0;n<N;n++){
        int a,b,c,d;pick(h1/13,h1%13,&s,&a,&b);pick(h2/13,h2%13,&s,&c,&d);
        if(a==c||a==d||b==c||b==d)continue;
        int used[52]={0};used[a]=used[b]=used[c]=used[d]=1;
        int bd[5];for(int k=0;k<5;k++){int x;do{x=rng(&s)%52;}while(used[x]);used[x]=1;bd[k]=x;}
        int h[7]={a,b,bd[0],bd[1],bd[2],bd[3],bd[4]},g[7]={c,d,bd[0],bd[1],bd[2],bd[3],bd[4]};
        int e1=eval7(h),e2=eval7(g);
        w+= e1>e2?1.0:(e1==e2?0.5:0.0);cnt++;
      }
      double e=cnt?w/cnt:0.5;
      eq[h1][h2]=e;eq[h2][h1]=1-e;
    }
  }
  FILE*f=fopen("eq.bin","wb");fwrite(eq,sizeof(double),169*169,f);fclose(f);
  printf("AA vs KK %.4f  AKs vs QQ %.4f  72o vs AA %.4f\n",eq[0][14],eq[1][13*2+2],eq[13*5+5>168?0:0][0]);
  return 0;}

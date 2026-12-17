"""Captura y maneja una ventana de Windows aunque este detras de otra. Pide Pillow.
ventana.py <pid> foto <png> | clic x y | mover x y | rueda N | tecla VK | espera S | lista  (puntos a 100 %)"""
import sys,ctypes as C,time
from ctypes import wintypes as W
u=C.windll.user32; g=C.windll.gdi32
u.SetProcessDpiAwarenessContext(C.c_void_p(-4))
pid=int(sys.argv[1]); found=[]
@C.WINFUNCTYPE(W.BOOL,W.HWND,W.LPARAM)
def cb(h,_):
    p=W.DWORD(); u.GetWindowThreadProcessId(h,C.byref(p))
    n=C.create_unicode_buffer(99); u.GetClassNameW(h,n,99)
    if p.value==pid and u.IsWindowVisible(h):
        r=W.RECT(); u.GetClientRect(h,C.byref(r)); found.append((r.right*r.bottom,h,n.value))
    return True
u.EnumWindows(cb,0)
found=[f for f in found if 'Event Target' not in f[2] and f[0]>0]
if not found: sys.exit('sin ventana')
found.sort(reverse=True)
sel=next((f for f in found if 'Window Class' in f[2]),found[0]); h=W.HWND(sel[1]); k=u.GetDpiForWindow(h)/96
def lp(x,y): return (int(y*k)<<16)|int(x*k)
a=sys.argv[2:]
while a:
    o=a.pop(0)
    if o=='foto':
        from PIL import Image
        r=W.RECT(); u.GetClientRect(h,C.byref(r)); w,t=r.right,r.bottom
        u.GetDC.restype=W.HDC; g.CreateCompatibleDC.restype=W.HDC; g.CreateCompatibleBitmap.restype=W.HBITMAP
        g.CreateCompatibleDC.argtypes=[W.HDC]; g.CreateCompatibleBitmap.argtypes=[W.HDC,C.c_int,C.c_int]; g.SelectObject.argtypes=[W.HDC,W.HGDIOBJ]
        u.PrintWindow.argtypes=[W.HWND,W.HDC,W.UINT]; g.GetDIBits.argtypes=[W.HDC,W.HBITMAP,W.UINT,W.UINT,C.c_void_p,C.c_void_p,W.UINT]
        s=u.GetDC(None); d=g.CreateCompatibleDC(s); b=g.CreateCompatibleBitmap(s,w,t); g.SelectObject(d,b)
        u.PrintWindow(h,d,3)
        import struct
        hd=C.create_string_buffer(struct.pack('<IiiHHIIiiII',40,w,-t,1,32,0,0,0,0,0,0)); buf=C.create_string_buffer(w*t*4)
        g.GetDIBits(d,b,0,t,buf,hd,0)
        Image.frombuffer('RGB',(w,t),buf.raw,'raw','BGRX').save(a.pop(0))
    elif o=='clic':
        x,y=float(a.pop(0)),float(a.pop(0))
        [u.PostMessageW(h,m,w,lp(x,y)) for m,w in((0x200,0),(0x201,1))]; time.sleep(.04); [u.PostMessageW(h,m,w,lp(x,y)) for m,w in((0x200,1),(0x202,0))]; time.sleep(.15)
    elif o=='mover':
        x,y=float(a.pop(0)),float(a.pop(0)); u.PostMessageW(h,0x200,0,lp(x,y)); time.sleep(.3)
    elif o=='rueda':
        n=int(a.pop(0)); u.PostMessageW(h,0x20A,(n*120&0xffff)<<16,0); time.sleep(.4)
    elif o=='tecla':
        v=int(a.pop(0),0); u.PostMessageW(h,0x100,v,1); time.sleep(.05); u.PostMessageW(h,0x101,v,0xC0000001); time.sleep(.1)
    elif o=='espera': time.sleep(float(a.pop(0)))
    elif o=='lista': print(found,k)

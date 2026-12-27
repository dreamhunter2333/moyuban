import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TextConverter } from '@/components/text-converter';

export function UrlEncoderPage() {
  const [component, setComponent] = useState(true);

  return (
    <TextConverter
      title="URL 编解码"
      encodedLabel="URL 编码文本"
      encode={component ? encodeURIComponent : encodeURI}
      decode={component ? decodeURIComponent : decodeURI}
      options={
        <Tabs value={component ? 'component' : 'uri'} onValueChange={(v) => setComponent(v === 'component')}>
          <TabsList aria-label="编码范围" className="grid w-full grid-cols-2 group-data-horizontal/tabs:h-auto">
            <TabsTrigger value="component" className="min-h-11">参数值</TabsTrigger>
            <TabsTrigger value="uri" className="min-h-11">完整 URL</TabsTrigger>
          </TabsList>
        </Tabs>
      }
    />
  );
}

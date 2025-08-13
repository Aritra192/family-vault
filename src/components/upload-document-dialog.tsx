'use client';

import { useState, useEffect, useTransition } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Loader2, Tag, UploadCloud, X } from 'lucide-react';
import { suggestTags } from '@/ai/flows/smart-tagging';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(1, 'Document name is required.'),
  description: z.string().min(1, 'Description is required.'),
  file: z.any().refine((files) => files?.length === 1, 'File is required.'),
  tags: z.array(z.string()).optional(),
});

export function UploadDocumentDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [suggestedTags, setSuggestedTags] = useState<string[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
      tags: [],
    },
  });

  const descriptionValue = form.watch('description');
  const currentTags = form.watch('tags') || [];

  useEffect(() => {
    const handler = setTimeout(() => {
      if (descriptionValue && descriptionValue.length > 20) {
        setIsAiLoading(true);
        startTransition(async () => {
          try {
            const result = await suggestTags({ documentContent: descriptionValue });
            setSuggestedTags(result.suggestedTags.filter(tag => !currentTags.includes(tag)));
          } catch (error) {
            console.error('Failed to suggest tags:', error);
             toast({
              variant: "destructive",
              title: "AI Error",
              description: "Could not fetch tag suggestions.",
            });
          } finally {
            setIsAiLoading(false);
          }
        });
      } else {
        setSuggestedTags([]);
      }
    }, 500); // 500ms debounce

    return () => clearTimeout(handler);
  }, [descriptionValue, currentTags, toast]);
  
  const addTag = (tag: string) => {
    form.setValue('tags', [...currentTags, tag]);
  };

  const removeTag = (tagToRemove: string) => {
    form.setValue('tags', currentTags.filter(tag => tag !== tagToRemove));
  };


  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Upload Successful",
      description: `Document "${values.name}" has been uploaded.`,
    })
    setIsOpen(false);
    form.reset();
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <UploadCloud className="-ml-1 mr-2 h-4 w-4" />
          Upload Document
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Upload a New Document</DialogTitle>
          <DialogDescription>
            Fill in the details below and select a file to upload to your vault.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Document Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., My Passport" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="A brief description of the document." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="tags"
              render={() => (
                <FormItem>
                   <FormLabel>Tags</FormLabel>
                   <div className="space-y-2">
                    <div className="flex flex-wrap gap-2">
                      {currentTags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="pr-1">
                          {tag}
                          <button onClick={() => removeTag(tag)} className="ml-1 rounded-full p-0.5 hover:bg-destructive/20">
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                     {(isAiLoading || suggestedTags.length > 0) && (
                       <div className="flex items-center gap-2 text-sm text-muted-foreground">
                         <Tag className="h-4 w-4" />
                         <p>AI Suggestions:</p>
                         {isAiLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                         <div className="flex flex-wrap gap-1">
                           {suggestedTags.map((tag) => (
                             <Badge key={tag} variant="outline" className="cursor-pointer" onClick={() => addTag(tag)}>
                               {tag}
                             </Badge>
                           ))}
                         </div>
                       </div>
                     )}
                   </div>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="file"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>File</FormLabel>
                  <FormControl>
                     <Input type="file" onChange={e => field.onChange(e.target.files)} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? 'Uploading...' : 'Upload'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
